import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jbmono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "WHOA Ambassadors — Wearable Art, Sacred Streetwear",
    template: "%s — WHOA Ambassadors",
  },
  description:
    "Join the WHOA Ambassador Program. Share your link, give your crew 15% off one-of-a-kind wearable art, and earn 10% commission on every sale.",
  keywords: [
    "WHOA",
    "wearewhoa.art",
    "brand ambassador program",
    "streetwear affiliate program",
    "wearable art",
    "sacred streetwear",
    "referral program",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${jbmono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink-950 text-bone-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
