import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isLive, site } from "@/content/site";
import "./globals.css";

/** Anek Latin at a slightly wide setting: a shop-sign face, for headings, buttons and numbers. */
const display = localFont({
  src: "./fonts/anek-latin-wide-600.woff2",
  weight: "600",
  variable: "--font-display",
  display: "swap",
});

/** Hind Madurai: reading text. The family also has Tamil, for when Tamil pages are written. */
const body = localFont({
  src: [
    { path: "./fonts/hind-madurai-400.woff2", weight: "400" },
    { path: "./fonts/hind-madurai-600.woff2", weight: "600" },
  ],
  variable: "--font-body",
  display: "swap",
});

/** Until the site is on the clinic's domain, shared links take their picture from the Vercel address. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = !isLive && vercel ? `https://${vercel}` : site.url;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/", siteName: site.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  robots: isLive ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
