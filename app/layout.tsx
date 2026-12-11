import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Payal Pal — Electrical Engineer",
  description:
    "Electrical engineer in London. Installation, testing and commissioning, design review and handover documentation across offshore EPC, solar PV and motor-drive projects.",
  openGraph: {
    title: "Payal Pal — Electrical Engineer",
    description: "Installation, testing & commissioning · Design review · Handover.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2efe9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
