# Salvator Mundi — Annual Christmas Carol Service

An interactive midnight-Jerusalem Christmas Carol Service web invitation built with Next.js 15, Tailwind CSS v4, and Framer Motion — configured for zero-config static hosting on **Vercel**, **Netlify**, or **Cloudflare Pages**.

## Highlights

- **Seamless Father Christmas Preloader & Velvet Curtain Reveal** — Articulated walking Father Christmas with matching champagne-gold bar, glowing Christmas tree reveal, and parting theatre curtains
- **Responsive Editorial Invitation Card** — Native per-device aspect-locked artworks (Mobile portrait, Tablet, Desktop wide landscape) with razor-sharp photographic candlelight ignition on hover/tap
- **Scroll-Activated Order of Service** — Smooth liturgical timeline with winter frost accents
- **Interactive Candlelight Vigil** — 7 clickable beeswax sanctuary candles with real-time HTML5 canvas flames, breeze response, and extinguishing smoke
- **Crystal Ice Cube Countdown** — Live countdown to **Monday, 21 December 2026 · 6:00 PM (Doors Open 5:30 PM)**
- **Cathedral Carol Synthesizer** — 5 selectable Christmas carols with instant track switching
- **Royal Guest Registry & Pass Ticket** — Generates a downloadable PNG pass + optional Google Sheets, Email notifications, and 1-tap WhatsApp confirmation

## Local Development

```bash
npm install
npm run dev
```

## Production Hosting (Vercel / Netlify / Cloudflare Pages)

```bash
npm run build
```

This generates a complete static production site inside `out/`.

### Environment Variables (Set in Hosting Dashboard — Never Commit Secrets)

Copy `.env.example` to `.env.local` for local testing, or configure these in your hosting dashboard:

- `NEXT_PUBLIC_SITE_URL` — Live domain URL (e.g. `https://salvator-mundi.vercel.app`) for WhatsApp/social preview cards
- `NEXT_PUBLIC_RSVP_ENDPOINT` — Deployed Google Apps Script Web App URL (see `scripts/google-apps-script-rsvp.gs`) to record every RSVP in Google Sheets and send email notifications
- `NEXT_PUBLIC_ORGANIZER_WHATSAPP` — Optional organizer WhatsApp number with country code (no `+`, e.g. `94771234567`)
