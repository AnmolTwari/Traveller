import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://wandertribe.co"),
  title: "WanderTribe | Curated Group Trips & Adventures across India",
  description: "Stop Scrolling. Start Tripping. Curated small-group departures (12-16 trippers) for solo travelers and friends across Spiti Valley, Meghalaya, Goa, and Kashmir. Lock your seat with ₹2,000 advance.",
  keywords: [
    "WanderTribe",
    "Group Trips India",
    "Spiti Valley group tour",
    "Meghalaya backpacking",
    "Solo travel India",
    "Solo female travel group",
    "Goa monsoon road trip",
    "Adventure community"
  ],
  authors: [{ name: "WanderTribe" }],
  openGraph: {
    title: "WanderTribe | Stop Scrolling. Start Tripping.",
    description: "Curated small-group adventures for solo travelers across India's most raw terrains. Verified stays, certified leaders & 100% solo-friendly vibes.",
    url: "https://wandertribe.co",
    siteName: "WanderTribe",
    images: [
      {
        url: "/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "WanderTribe Adventure Group Expeditions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WanderTribe | Curated Group Trips",
    description: "Curated small-group adventures for solo travelers across India.",
    images: ["/hero-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#090d16] text-slate-100 selection:bg-amber-500 selection:text-slate-950 font-['Plus_Jakarta_Sans',sans-serif]">
        {children}
      </body>
    </html>
  );
}
