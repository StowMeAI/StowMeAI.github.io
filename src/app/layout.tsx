import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { getSiteConfig } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const origin = getSiteConfig().origin;
  const description =
    "A photo, a voice note, a useful link. Keep what matters together, and find it when you need it. An iPhone app in development.";
  return {
    metadataBase: origin ? new URL(origin) : undefined,
    title: "StowMe — Keep the moment. Find the detail.",
    description,
    openGraph: {
      title: "StowMe — Keep the moment. Find the detail.",
      description,
      siteName: "StowMe",
      type: "website",
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
