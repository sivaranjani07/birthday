import type { Metadata } from "next";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cursive",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy 27th Birthday, My Love | A Digital Love Story",
  description: "A personal love story, interactive birthday experience, and cinematic gift for my husband's 27th birthday.",
  keywords: ["Birthday", "27th Birthday", "Love Story", "Husband Birthday", "Interactive Gift"],
  authors: [{ name: "Your Love" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${playfair.variable} ${inter.variable} ${greatVibes.variable}`}>
      <body suppressHydrationWarning className="bg-[#070509] text-[#f5f0eb] antialiased selection:bg-[#991b1b] selection:text-white overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
