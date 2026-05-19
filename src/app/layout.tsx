import type { Metadata } from "next";
import { Cormorant_Garamond, Syne } from "next/font/google";
import { AgeGate } from "@/components/AgeGate";
import "./globals.css";

const syne = Syne({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Indri | India's First Triple Cask Single Malt Whisky",
  description:
    "Indri–Trini: award-winning Indian single malt. Non chill-filtered, no added colour. Explore expressions, awards, and the Piccadily distillery story.",
  openGraph: {
    title: "Indri Single Malt Indian Whisky",
    description: "India's First Triple Cask Single Malt — Indri–Trini",
    siteName: "Indri",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-ink text-foreground antialiased">
        <AgeGate>{children}</AgeGate>
      </body>
    </html>
  );
}
