"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Phone, Share2, Ticket } from "lucide-react";
import { CHIEF_GUEST, EVENT_INFO, INVITATION_CONTACTS } from "@/data/eventData";

interface InvitationScrollProps {
  onOpenRsvp: () => void;
  rsvpGuestName?: string | null;
}

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${EVENT_INFO.title} — ${EVENT_INFO.subtitle}`,
    dates: "20261221T183000/20261221T210000",
    location: "Dharmaloka Hall, University of Kelaniya",
    details: [
      "You are cordially invited to Salvator Mundi — Annual Christmas Carol Service.",
      "",
      `"${EVENT_INFO.verse}" — ${EVENT_INFO.verseCite}`,
      "",
      "Date: Monday, 21 December 2026",
      "Time: 6:30 PM",
      "Venue: Dharmaloka Hall, University of Kelaniya",
      `Chief Guest: ${CHIEF_GUEST.name} (${CHIEF_GUEST.rank}, ${CHIEF_GUEST.role}, ${CHIEF_GUEST.faculty})`,
      "",
      "Organizing Committee: President — Sasindu | Secretary — Liyathma",
    ].join("\n"),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Bethlehem Night Sky Luxury Formal Invitation Card:
 * - Features the starry Bethlehem midnight frame, ancient limestone village & Three Wise Men
 * - Pixel-aligned 4:4:4 photographic unlit -> lit crossfade:
 *     At rest: quiet dark unlit Bethlehem village windows beneath the midnight sky
 *     On hover/tap: every Bethlehem house window illuminates in warm golden lantern light!
 * - Typography, editorial date band, Chief Guest, buttons & contacts sit cleanly in the
 *   upper starry sky so the Bethlehem village & Three Wise Men remain 100% unobstructed.
 */
export default function InvitationScroll({
  onOpenRsvp,
  rsvpGuestName,
}: InvitationScrollProps) {
  const [statusMessage, setStatusMessage] = useState("");
  const [isCardHovered, setIsCardHovered] = useState(false);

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
      className="scroll-mt-20 relative mx-auto max-w-6xl px-3.5 py-14 sm:px-6 sm:py-22"
    >
      {/* Aspect-Locked Starry Bethlehem Editorial Invitation Card */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={() => setIsCardHovered(false)}
        onTouchStart={() => setIsCardHovered((v) => !v)}
        className={`relative mx-auto w-full max-w-[440px] min-h-[640px] aspect-[818/1496] sm:min-h-0 sm:max-w-[640px] lg:max-w-[700px] sm:aspect-[1058/1500] overflow-hidden rounded-2xl border bg-[#061124] transition-all duration-700 ${
          isCardHovered
            ? "border-[#dceaf6]/50 shadow-[0_34px_95px_rgba(2,6,16,0.96),0_0_42px_rgba(252,214,132,0.16)]"
            : "border-[#c6d7e6]/25 shadow-[0_30px_86px_rgba(2,6,16,0.92)]"
        }`}
      >
        {/* Pixel-Aligned 4:4:4 Photographic Unlit -> Lit Bethlehem Village Crossfade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {/* Base Layer (Rest): Quiet Dark Midnight Bethlehem Houses */}
          <picture className="block h-full w-full">
            <source
              media="(min-width: 640px)"
              srcSet="/images/invitation-bethlehem-unlit.jpg"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/invitation-bethlehem-mobile-unlit.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-fill brightness-[0.94] contrast-[1.02]"
            />
          </picture>

          {/* Lit Layer (Hover/Tap): Bethlehem House Windows Turn On in Warm Golden Lantern Light */}
          <picture
            className={`absolute inset-0 block h-full w-full transition-opacity duration-700 ease-out ${
              isCardHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <source
              media="(min-width: 640px)"
              srcSet="/images/invitation-bethlehem-lit.jpg"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/invitation-bethlehem-mobile-lit.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-fill brightness-[1.03] saturate-[1.08]"
            />
          </picture>

          {/* Living Warm Lantern Glow Localized Exclusively Over the Bethlehem Village Houses on Hover */}
          <div
            className={`pointer-events-none absolute bottom-[6%] left-[3%] h-[20%] w-[44%] rounded-full transition-opacity duration-700 ${
              isCardHovered ? "animate-candle-breathe opacity-85" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse 68% 62% at 44% 56%, rgba(255, 206, 108, 0.34) 0%, rgba(246, 166, 58, 0.14) 48%, transparent 78%)",
              filter: "blur(14px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Subtle Celestial Horizon Radiance Behind the Three Wise Men on Hover */}
          <div
            className={`pointer-events-none absolute right-[8%] bottom-[9%] h-[16%] w-[36%] rounded-full transition-opacity duration-700 ${
              isCardHovered ? "opacity-65" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 52% 55%, rgba(208, 232, 255, 0.24) 0%, transparent 76%)",
              filter: "blur(16px)",
              mixBlendMode: "screen",
            }}
          />
        </div>

        {/* Formal Invitation Content Framed Cleanly in the Upper Starry Sky (Tight Balanced Spacing on PC + Clear of Village & Wise Men!) */}
        <div className="relative z-10 flex h-full flex-col items-center justify-between px-7 pt-[9.5%] pb-[24%] text-center sm:justify-center sm:gap-5 sm:px-14 sm:pt-[8.5%] sm:pb-[29.5%] lg:gap-5.5 lg:px-16 lg:pt-[8.5%] lg:pb-[30%]">
          {/* Upper Header: Two-Line Eyebrow + Hero-Style Brushed Silver "Salvator Mundi" Logo + Invite Line */}
          <header className="flex w-full max-w-[540px] flex-col items-center">
            <p className="font-display text-[8px] min-[400px]:text-[9px] sm:text-[10px] font-medium uppercase leading-[1.55] tracking-[0.22em] sm:tracking-[0.32em] text-[#dceaf6]/92 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              Together With Our Community
              <span className="block">In the Spirit of Bethlehem</span>
            </p>

            {/* Hero-Style Brushed Silver Calligraphic "Salvator Mundi" Logo */}
            <h2 className="mt-1 sm:mt-1.5 w-[132px] min-[400px]:w-[152px] sm:w-[196px] lg:w-[212px]">
              <span className="sr-only">Salvator Mundi</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/salvator-mundi-hero.png"
                alt="Salvator Mundi"
                width={864}
                height={560}
                draggable={false}
                className="block h-auto w-full object-contain brightness-[0.96] contrast-[1.1] drop-shadow-[0_8px_24px_rgba(2,8,20,0.95)]"
              />
            </h2>

            <p className="mt-1 sm:mt-2 font-display text-[8px] min-[400px]:text-[9px] sm:text-[10.5px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.26em] text-[#eef7fb]/92 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              We Invite You to Join Our Christmas Carol Service
            </p>
          </header>

          {/* Signature Horizontal Editorial Band */}
          <div className="my-1 sm:my-0 w-full max-w-[275px] min-[400px]:max-w-[305px] sm:max-w-[520px] lg:max-w-[580px]">
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/20 via-[#dceaf6]/75 to-[#c6d7e6]/20"
            />

            {/* Desktop & Tablet 5-Column Editorial Row */}
            <div className="hidden sm:grid sm:grid-cols-[1.18fr_1px_0.54fr_1px_0.72fr_1px_0.62fr_1px_1.24fr] items-center py-3.5 text-[#eef7fb] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              <div className="px-2 text-center">
                <p className="font-display text-[10px] lg:text-[10.5px] uppercase leading-[1.45] tracking-[0.13em] text-[#e6f1fa]">
                  Six Thirty in the
                  <span className="block">Evening</span>
                </p>
                <p className="mt-0.5 font-body text-[11px] italic text-[#c6d7e6]/85">
                  6:30 PM Onwards
                </p>
              </div>

              <span aria-hidden="true" className="h-10 w-px bg-[#dceaf6]/50" />

              <div className="px-2 text-center font-display text-lg lg:text-[1.2rem] uppercase tracking-[0.14em] text-[#eef7fb]">
                Dec
              </div>

              <span aria-hidden="true" className="h-10 w-px bg-[#dceaf6]/50" />

              <div className="px-2 text-center">
                <span className="block font-display text-[10px] uppercase tracking-[0.22em] text-[#dceaf6]/90">
                  Mon
                </span>
                <span className="mt-0.5 block font-display text-[2rem] lg:text-[2.3rem] font-normal leading-none tracking-[0.04em] text-[#fff8e3]">
                  21
                </span>
              </div>

              <span aria-hidden="true" className="h-10 w-px bg-[#dceaf6]/50" />

              <div className="px-2 text-center font-display text-lg lg:text-[1.2rem] tracking-[0.1em] text-[#eef7fb]">
                2026
              </div>

              <span aria-hidden="true" className="h-10 w-px bg-[#dceaf6]/50" />

              <div className="px-2 text-center">
                <p className="font-display text-[10px] lg:text-[10.5px] uppercase leading-[1.45] tracking-[0.12em] text-[#e6f1fa]">
                  Dharmaloka Hall
                </p>
                <p className="mt-0.5 font-body text-[11px] italic text-[#c6d7e6]/90">
                  University of Kelaniya
                </p>
              </div>
            </div>

            {/* Mobile Clean Two-Tier Editorial Band (< 640px) */}
            <div className="flex flex-col items-center gap-2 py-2.5 sm:hidden text-[#eef7fb] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              <div className="grid w-full max-w-[215px] grid-cols-[1fr_1px_1.15fr_1px_1fr] items-center">
                <span className="font-display text-xs uppercase tracking-[0.14em]">
                  Dec
                </span>
                <span aria-hidden="true" className="h-7 w-px bg-[#dceaf6]/50" />
                <div>
                  <span className="block font-display text-[8px] uppercase tracking-[0.2em] text-[#dceaf6]/90">
                    Mon
                  </span>
                  <span className="block font-display text-[1.5rem] leading-none text-[#fff8e3]">
                    21
                  </span>
                </div>
                <span aria-hidden="true" className="h-7 w-px bg-[#dceaf6]/50" />
                <span className="font-display text-xs tracking-[0.1em]">
                  2026
                </span>
              </div>

              <div className="h-px w-28 bg-[#dceaf6]/30" />

              <div className="grid w-full grid-cols-[1fr_1px_1.15fr] items-center gap-x-2">
                <p className="font-display text-[8px] min-[400px]:text-[8.5px] uppercase leading-[1.45] tracking-[0.12em] text-[#e6f1fa]">
                  6:30 PM Evening
                  <span className="block font-body text-[9.5px] normal-case italic tracking-normal text-[#c6d7e6]/85">
                    Monday Evening
                  </span>
                </p>
                <span aria-hidden="true" className="h-6 w-px bg-[#dceaf6]/40" />
                <p className="font-display text-[8px] min-[400px]:text-[8.5px] uppercase leading-[1.45] tracking-[0.1em] text-[#e6f1fa]">
                  Dharmaloka Hall
                  <span className="block font-body text-[9.5px] normal-case italic tracking-normal text-[#c6d7e6]/85">
                    University of Kelaniya
                  </span>
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/20 via-[#dceaf6]/75 to-[#c6d7e6]/20"
            />
          </div>

          {/* Chief Guest of Honour — Framed Cleanly Inside the Starry Sky */}
          <div className="my-1 sm:my-0 w-full max-w-[265px] min-[400px]:max-w-[295px] sm:max-w-[495px] lg:max-w-[540px] rounded-xl border border-[#fce7b2]/25 bg-[#051228]/58 px-3 py-2 sm:px-5 sm:py-3 backdrop-blur-sm">
            <p className="font-display text-[7.5px] sm:text-[9px] uppercase tracking-[0.26em] text-[#fce7b2]">
              Chief Guest
            </p>
            <p className="mt-0.5 font-display text-[11px] min-[400px]:text-[12px] sm:text-[15px] font-medium tracking-[0.06em] text-white drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              {CHIEF_GUEST.name}
            </p>
            <p className="mt-0.5 font-body text-[9.5px] min-[400px]:text-[10.5px] sm:text-[13px] italic leading-[1.35] text-[#dceaf6]/92">
              {CHIEF_GUEST.rank} &middot; {CHIEF_GUEST.role}
            </p>
            <p className="font-body text-[9px] min-[400px]:text-[10px] sm:text-[12px] text-[#b9cde0]">
              {CHIEF_GUEST.faculty}
            </p>
          </div>

          {/* Closing Script Line + Action Buttons + Organizing Committee Contacts */}
          <footer className="flex w-full max-w-[265px] min-[400px]:max-w-[290px] sm:max-w-[530px] lg:max-w-[580px] flex-col items-center">
            <p className="whitespace-nowrap font-script text-[1.05rem] min-[400px]:text-[1.18rem] sm:text-[1.6rem] tracking-[0.015em] text-[#dceaf6] drop-shadow-[0_2px_10px_rgba(2,8,20,0.95)]">
              Sacred Carols &middot; Candlelight &middot; Fellowship
            </p>

            {/* Action Buttons: Sleek Primary + 2-Col Secondary on Mobile, ONE Horizontal Line on Tablet/Desktop */}
            <div className="mt-2 sm:mt-3.5 grid w-full max-w-[235px] grid-cols-2 gap-1.5 sm:flex sm:max-w-none sm:flex-row sm:flex-nowrap sm:items-center sm:justify-center sm:gap-2.5">
              <button
                type="button"
                onClick={onOpenRsvp}
                className="col-span-2 inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#dceaf6]/70 bg-gradient-to-b from-[#1a3c6b]/85 to-[#0b1f3f]/90 px-3.5 py-1.5 sm:px-4 sm:py-2 lg:px-4.5 font-display text-[8.5px] sm:text-[9.5px] lg:text-[10px] font-medium uppercase tracking-[0.14em] lg:tracking-[0.16em] text-[#eef7fb] shadow-[0_8px_22px_rgba(2,8,20,0.75)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2] hover:text-white"
              >
                <Ticket className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#fce7b2]" />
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
                className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full border border-[#c6d7e6]/45 bg-[#081934]/78 px-2.5 py-1.5 sm:px-4 sm:py-2 lg:px-4.5 font-display text-[8px] sm:text-[9.5px] lg:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.14em] lg:tracking-[0.16em] text-[#eef7fb] shadow-[0_6px_18px_rgba(2,8,20,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2]/75 hover:bg-[#122e59]/85"
              >
                <CalendarPlus className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#fce7b2]" />
                <span className="sm:hidden">Calendar</span>
                <span className="hidden sm:inline">Add to Calendar</span>
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full border border-[#c6d7e6]/38 bg-[#07152c]/72 px-2.5 py-1.5 sm:px-4 sm:py-2 lg:px-4.5 font-display text-[8px] sm:text-[9.5px] lg:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.14em] lg:tracking-[0.16em] text-[#dceaf6] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dceaf6]/75 hover:bg-[#112a52]/80 hover:text-white"
              >
                <Share2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#dceaf6]" />
                <span className="sm:hidden">Share</span>
                <span className="hidden sm:inline">Share Invitation</span>
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="mt-1 font-body text-xs sm:text-sm italic text-[#fce7b2]"
              >
                {statusMessage}
              </p>
            )}

            {/* Organizing Contact Details With Clickable Phone Numbers */}
            <div className="mt-2.5 sm:mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-[#c6d7e6]/20 pt-2 text-center">
              {INVITATION_CONTACTS.map((person, idx) => (
                <a
                  key={person.role}
                  href={`tel:${person.tel}`}
                  className="inline-flex items-center gap-1 whitespace-nowrap font-body text-[9.5px] min-[400px]:text-[10.5px] sm:text-[12.5px] text-[#e6f1fa] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)] transition hover:text-[#fce7b2]"
                >
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mr-1 hidden sm:inline text-[#c6d7e6]/50"
                    >
                      &middot;
                    </span>
                  )}
                  <Phone className="h-2.5 w-2.5 shrink-0 text-[#fce7b2]/85" />
                  <span className="italic text-[#b9cde0]">{person.role}:</span>
                  <span className="font-medium text-white">{person.name}</span>
                  <span className="tabular-nums text-[#dceaf6]/90">
                    ({person.phone})
                  </span>
                </a>
              ))}
            </div>
          </footer>
        </div>
      </motion.article>
    </section>
  );
}
