import type { Metadata, Viewport } from "next";
import {
  Instrument_Sans,
  Instrument_Serif,
  Noto_Sans_Oriya,
} from "next/font/google";
import { Preloader } from "@/components/layout/Preloader";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const notoSansOriya = Noto_Sans_Oriya({
  subsets: ["oriya"],
  weight: ["400", "500"],
  variable: "--font-noto-sans-oriya",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pranab Prakash Das",
    template: "%s | Pranab Prakash Das",
  },
  description:
    "Personal profile of Pranab Prakash Das, popularly known as Bobby Das.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the safe-area insets in globals.css take effect.
  viewportFit: "cover",
  themeColor: "#F3F5F1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      // The preloader script sets an attribute here before React starts.
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${notoSansOriya.variable}`}
    >
      <body className="font-sans antialiased">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
