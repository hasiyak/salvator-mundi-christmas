"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Heart, Share2, Ticket } from "lucide-react";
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
 * Wide Luxury Formal Christmas Invitation Card:
 * - Uncropped aspect-locked left/center/right frames so there is ZERO duplication
 *   and BOTH live candle flames anchor pixel-perfectly onto the exact black wicks
 * - Uses clean unlit candle base (invitation-card-unlit.jpg) so candles look truly
 *   unlit at rest and ignite realistically from their wicks on hover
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
      className="scroll-mt-20 relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Generous Wide Formal Luxury Invitation Card */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={handleCardPointerLeave}
        onTouchStart={() => setIsCardHovered(true)}
        onPointerMove={handleCardPointerMove}
        className={`relative mx-auto w-full max-w-[820px] min-h-[640px] sm:min-h-[780px] overflow-hidden rounded-2xl border bg-[#0e192a] transition-all duration-700 ${
          isCardHovered
            ? "border-[#dceaf6]/50 shadow-[0_34px_95px_rgba(2,6,16,0.96),0_0_45px_rgba(252,214,132,0.16)]"
            : "border-[#c6d7e6]/25 shadow-[0_30px_86px_rgba(2,6,16,0.92)]"
        }`}
      >
        {/* Seamless Extended Double Silver Border Lines Connecting Widened Left & Right Frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[12%] top-[3.1%] z-10 flex flex-col gap-[5px] opacity-55"
        >
          <span className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/80 via-[#dceaf6]/70 to-[#c6d7e6]/80" />
          <span className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/45 via-[#dceaf6]/45 to-[#c6d7e6]/45" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[12%] bottom-[3.6%] z-10 flex flex-col gap-[5px] opacity-55"
        >
          <span className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/45 via-[#dceaf6]/45 to-[#c6d7e6]/45" />
          <span className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/80 via-[#dceaf6]/70 to-[#c6d7e6]/80" />
        </div>

        {/* Uncropped Exact-Aspect Invitation Artwork (Left Bow, Center Star, Right Unlit Candles) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {/* Ambient Starry Midnight Sky Backing */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 24%, rgba(28, 52, 86, 0.55) 0%, rgba(14, 25, 42, 0.92) 65%, #0b1525 100%)",
            }}
          />

          {/* Center Bethlehem Star ONLY (uncropped 682:1024, responsive height on mobile) */}
          <div className="pointer-events-none absolute top-0 left-1/2 h-[480px] sm:h-full aspect-[682/1024] -translate-x-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/invitation-card-unlit.jpg"
              alt=""
              draggable={false}
              className={`h-full w-full object-fill mix-blend-lighten transition-all duration-700 ${
                isCardHovered
                  ? "opacity-92 brightness-[1.14] saturate-[1.35]"
                  : "opacity-65 brightness-[0.82] saturate-[0.85]"
              }`}
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, transparent 40%, black 47%, black 55%, transparent 62%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, transparent 40%, black 47%, black 55%, transparent 62%, transparent 100%)",
              }}
            />
          </div>

          {/* Left Velvet Bow, Silver Bauble & Pine Frame (scales cleanly on mobile without overlapping center) */}
          <div className="pointer-events-none absolute top-0 left-0 h-[430px] sm:h-full aspect-[682/1024]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/invitation-card-unlit.jpg"
              alt=""
              draggable={false}
              className={`h-full w-full object-fill transition-all duration-700 ${
                isCardHovered
                  ? "opacity-98 brightness-[1.12] saturate-[1.38] contrast-[1.04]"
                  : "opacity-80 brightness-[0.72] saturate-[0.74]"
              }`}
              style={{
                maskImage:
                  "linear-gradient(to right, black 0%, black 34%, transparent 50%)",
                WebkitMaskImage:
                  "linear-gradient(to right, black 0%, black 34%, transparent 50%)",
              }}
            />
          </div>

          {/* Right Pine, Filigree & Candles (uncropped 682:1024 -> EXACT wick coordinates on mobile & desktop!) */}
          <div className="pointer-events-none absolute bottom-0 sm:top-0 right-0 h-[460px] sm:h-full aspect-[682/1024]">
            {/* Clean Unlit Candle Artwork (charred black wicks clearly visible, zero fake dark circles) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/invitation-card-unlit.jpg"
              alt=""
              draggable={false}
              className={`h-full w-full object-fill transition-all duration-700 ${
                isCardHovered
                  ? "opacity-98 brightness-[1.12] saturate-[1.38] contrast-[1.04]"
                  : "opacity-80 brightness-[0.7] saturate-[0.72]"
              }`}
              style={{
                maskImage:
                  "linear-gradient(to left, black 0%, black 34%, transparent 52%)",
                WebkitMaskImage:
                  "linear-gradient(to left, black 0%, black 34%, transparent 52%)",
              }}
            />

            {/* Warm Candlelight Glow Illuminating Wax Crowns, Brass Holder & Ribbon on Hover */}
            <div
              className={`pointer-events-none absolute right-[-4%] bottom-[16%] h-[50%] w-[56%] rounded-full transition-opacity duration-700 ${
                isCardHovered ? "animate-wax-glow opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse at 78% 58%, rgba(255, 206, 112, 0.36) 0%, rgba(242, 148, 48, 0.14) 48%, transparent 76%)",
                filter: "blur(16px)",
              }}
            />

            {/* Live Physics Candle Flame #1 — Anchored Dead-On Lower Candle Black Wick */}
            <div className="pointer-events-none absolute top-[69.7%] right-[12.9%] z-20 translate-x-1/2 -translate-y-[82%] scale-[0.58] sm:scale-[0.9] origin-[50%_82%]">
              <RealisticCandleFlame
                isLit={isCardHovered}
                seed={11}
                breezeRef={breezeRef}
                flameScale={0.94}
              />
            </div>

            {/* Live Physics Candle Flame #2 — Anchored Dead-On Upper Candle Black Wick */}
            <div className="pointer-events-none absolute top-[54.7%] right-[0.4%] z-20 translate-x-1/2 -translate-y-[82%] scale-[0.64] sm:scale-[0.98] origin-[50%_82%]">
              <RealisticCandleFlame
                isLit={isCardHovered}
                seed={17}
                breezeRef={breezeRef}
                flameScale={1.04}
              />
            </div>
          </div>

          {/* Subtle Center Legibility Cushion */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 52% 56% at 50% 54%, rgba(8, 17, 32, 0.35) 0%, transparent 74%)",
            }}
          />
        </div>

        {/* Classic Formal Invitation Content Safely Framed Inside the Wide Silver Border */}
        <div className="relative z-10 flex h-full min-h-[640px] sm:min-h-[820px] flex-col items-center justify-between px-6 pt-24 pb-10 text-center sm:px-24 sm:pt-36 sm:pb-14">
          {/* Upper Title Composition */}
          <header className="w-full">
            <p className="font-display text-[9.5px] sm:text-xs font-medium uppercase tracking-[0.28em] sm:tracking-[0.36em] text-[#dceaf6]/90 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              You&apos;re Invited to Our
            </p>

            <h2 className="-mt-1 pt-4 pb-1 px-4 font-script text-[3.5rem] min-[400px]:text-[4.2rem] sm:text-[5.75rem] leading-[1.16] font-normal text-silver-gradient drop-shadow-[0_4px_16px_rgba(2,8,20,0.92)]">
              Christmas
            </h2>

            <p className="-mt-2 font-display text-xs sm:text-[1.25rem] font-medium uppercase tracking-[0.34em] sm:tracking-[0.44em] text-[#eef7fb] drop-shadow-[0_2px_10px_rgba(2,8,20,0.95)]">
              Carol Service
            </p>

            <p className="mt-2 font-morris-roman-alt text-base sm:text-[1.3rem] tracking-[0.08em] text-[#c6d7e6]/90 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              Salvator Mundi
            </p>

            <p className="mx-auto mt-4 sm:mt-5 max-w-[300px] sm:max-w-[430px] font-body text-[0.95rem] sm:text-[1.16rem] italic leading-relaxed text-[#e6f1fa]/95 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              Let&apos;s gather beneath the midnight star, rejoice in sacred
              carols, and celebrate the true meaning of Christmas together.
            </p>

            {/* Minimal Silver Hairline Divider with Small Center Star */}
            <div
              aria-hidden="true"
              className="mx-auto mt-5 sm:mt-6 flex max-w-[240px] sm:max-w-[340px] items-center justify-center gap-3"
            >
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c6d7e6]/60 to-[#c6d7e6]/80" />
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#dceaf6]"
                fill="currentColor"
              >
                <path d="M12 2 L13.8 10.2 L22 12 L13.8 13.8 L12 22 L10.2 13.8 L2 12 L10.2 10.2 Z" />
              </svg>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c6d7e6]/60 to-[#c6d7e6]/80" />
            </div>
          </header>

          {/* Clean Wide Split-Line Event Details (Mobile-Safe Columns) */}
          <div className="my-5 sm:my-6 w-full max-w-[460px]">
            <div className="grid grid-cols-[74px_1px_1fr] min-[400px]:grid-cols-[88px_1px_1fr] sm:grid-cols-[116px_1px_1fr] items-stretch gap-x-3.5 sm:gap-x-6 text-left">
              {/* Labels Column */}
              <div className="flex flex-col justify-between space-y-3 sm:space-y-3.5 py-0.5 text-right font-display text-[9px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#c6d7e6]/90">
                <span>Date:</span>
                <span>Time:</span>
                <span>Location:</span>
                <span className="pt-3 sm:pt-5">Attire:</span>
              </div>

              {/* Crisp Vertical Silver Hairline Divider */}
              <div
                aria-hidden="true"
                className="w-px bg-gradient-to-b from-[#c6d7e6]/25 via-[#dceaf6]/70 to-[#c6d7e6]/25"
              />

              {/* Values Column */}
              <div className="flex flex-col justify-between space-y-2.5 sm:space-y-3 py-0.5 font-body text-[0.94rem] sm:text-[1.14rem] leading-snug text-[#f2f8fd] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
                <span>Monday, December 21, 2026</span>
                <span>6:00 PM (Doors Open 5:30 PM)</span>
                <span>
                  Grand Sanctuary Hall
                  <span className="block text-xs sm:text-sm italic text-[#c6d7e6]/90">
                    Old Jerusalem Midnight Vigil
                  </span>
                </span>
                <span>Royal Midnight Blue &amp; Silver</span>
              </div>
            </div>

            {/* Graceful Single-Line Script Highlight */}
            <p className="mt-5 sm:mt-7 whitespace-nowrap font-script text-[1.18rem] min-[400px]:text-[1.38rem] sm:text-[1.72rem] tracking-[0.015em] text-[#dceaf6] drop-shadow-[0_2px_10px_rgba(2,8,20,0.95)]">
              Sacred Carols &middot; Candlelight &middot; Fellowship
            </p>
          </div>

          {/* Lower RSVP + Calendar (Row 1) & Share Button (Row 2) */}
          <footer className="w-full">
            <div className="flex flex-col items-center gap-2.5">
              {/* Row 1: RSVP & Add to Calendar on one clean line */}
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

              {/* Row 2: Share Invitation Button */}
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

            <p className="mt-4 font-display text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.26em] text-[#c6d7e6]/90 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              We Can&apos;t Wait to Celebrate With You!
            </p>
            <Heart
              aria-hidden="true"
              className="mx-auto mt-1.5 h-3.5 w-3.5 stroke-[1.5] text-[#dceaf6]/85"
            />
          </footer>
        </div>
      </motion.article>
    </section>
  );
}
