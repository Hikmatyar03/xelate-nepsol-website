import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { organizationLd } from "@/lib/structured-data";

// Self-hosted variable fonts (brand system: Montserrat + Inter).
// Replaces the render-blocking third-party stylesheet the site used before.
const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght-normal.woff2",
  variable: "--font-montserrat",
  weight: "100 900",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Xelate & Nepsol — Kidney Health Solutions",
    template: "%s | Xelate & Nepsol",
  },
  description:
    "Two precision-formulated kidney health products: Xelate for advanced daily kidney support, and Nepsol for effective relief from kidney stones. DRAP-registered.",
  keywords: [
    "Xelate",
    "Nepsol",
    "kidney health",
    "kidney stone relief",
    "urinary health",
    "sachets",
    "capsules",
    "DRAP registered",
    "Rise Biosciences",
  ],
  openGraph: {
    type: "website",
    siteName: "Xelate & Nepsol",
    locale: "en_PK",
    images: [
      {
        url: "/hero/rise-hero-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "Nepsol and Xelate by Rise Biosciences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/hero/rise-hero-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1f18",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
