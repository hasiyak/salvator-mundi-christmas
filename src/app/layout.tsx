import type { Metadata, Viewport } from "next";
import GlobalCarolPlayer from "@/components/GlobalCarolPlayer";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Salvator Mundi | Annual Christmas Carol Service Invitation",
  description:
    "You are cordially invited to Salvator Mundi — Annual Christmas Carol Service. An evening of sacred carols, candlelight, and royal Jerusalem stillness.",
  keywords: [
    "Salvator Mundi",
    "Christmas Carol Service",
    "Christmas Invitation",
    "Candlelight Vigil",
    "Annual Carol Service",
  ],
  openGraph: {
    title: "Salvator Mundi — Annual Christmas Carol Service",
    description:
      "You are cordially invited to an evening of sacred carols and candlelight at Dharmaloka Hall, University of Kelaniya. Monday, 21 December 2026 · 6:30 PM.",
    type: "website",
    images: [
      {
        url: "/images/invitation-desktop-lit-v3.jpg",
        width: 1024,
        height: 860,
        alt: "Salvator Mundi — Annual Christmas Carol Service Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salvator Mundi — Annual Christmas Carol Service",
    description:
      "You are cordially invited to an evening of sacred carols, candlelight, and royal Jerusalem stillness.",
    images: ["/images/invitation-desktop-lit-v3.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Salvator Mundi",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050c1a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Strip browser-extension injected attributes (e.g. Bitdefender bis_skin_checked) before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var attrs=['bis_skin_checked','bis_register'];var clean=function(el){if(!el||el.nodeType!==1)return;for(var i=0;i<attrs.length;i++){if(el.hasAttribute(attrs[i]))el.removeAttribute(attrs[i]);}};var mo=new MutationObserver(function(muts){for(var i=0;i<muts.length;i++){clean(muts[i].target);}});mo.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:attrs});document.addEventListener('DOMContentLoaded',function(){var nodes=document.querySelectorAll('[bis_skin_checked],[bis_register]');for(var i=0;i<nodes.length;i++)clean(nodes[i]);});window.addEventListener('load',function(){setTimeout(function(){mo.disconnect();},4000);});}catch(e){}})();`,
          }}
        />
        <link
          rel="preload"
          as="image"
          href="/images/jerusalem-night-bg.jpg"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/salvator-mundi-hero.png"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="audio"
          href="/audio/salvator-mundi-carol.mp3"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-[#050c1a] text-[#dceaf6] antialiased selection:bg-[#264974] selection:text-[#eef7fb] overflow-x-clip"
      >
        {children}
        <GlobalCarolPlayer />
      </body>
    </html>
  );
}
