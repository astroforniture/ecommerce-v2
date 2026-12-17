import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Stampa e Rilegatura Tesi a Mantova e Online | Astro Legatoria",
    template: `%s | ${SITE.brand}`,
  },
  description:
    "Calcola online il prezzo della tua tesi, scegli ritiro a Mantova o spedizione in tutta Italia. Rilegatura artigianale, assistenza WhatsApp e preventivo immediato.",
  keywords: [
    "stampa tesi",
    "rilegatura tesi",
    "tesi Mantova",
    "stampa tesi online",
    "rilegatura tesi online",
    "prezzo tesi",
    "preventivo tesi",
    "astro legatoria",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: SITE.brand,
    title: "Stampa e Rilegatura Tesi a Mantova e Online",
    description:
      "Preventivo immediato per stampa e rilegatura tesi, con ritiro a Mantova o spedizione in tutta Italia.",
    images: [{ url: "/images/hero-volumi-oro.jpg" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased`}>
        <SiteHeader />
        <main className="min-h-[70vh]">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <CookieBanner />
      </body>
    </html>
  );
}
