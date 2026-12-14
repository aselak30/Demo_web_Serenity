
import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Jost,
} from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site, img } from "@/lib/site";

import "./globals.css";

// Serif font - Cormorant Garamond
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

// Sans-serif font - Jost
const sans = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: `${site.name} | Spa & Wellness (Concept Demo)`,
    template: `%s | ${site.name}`,
  },

  description: site.description,

  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: img.hero,
        width: 2000,
        height: 1333,
        alt: "Calm spa treatment room",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [img.hero],
  },
};

// Viewport configuration
export const viewport: Viewport = {
  themeColor: "#FAF6EE",
  width: "device-width",
  initialScale: 1,
};

// Root Layout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-olive focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>

        <div className="bg-olive-dark px-4 py-2 text-center text-xs text-ivory/80">
          Fictional concept website by DevNest Solutions. Not a real business.
        </div>

        <Header />

        <main id="main">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
