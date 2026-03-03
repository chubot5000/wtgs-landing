import type { Metadata } from "next";
import { Nunito, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-nunito",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Where the Giants Sleep",
  description: "A sleep podcast that wraps you in story, sound, and stillness. Drift off with tales told in a gentle voice under a sky full of stars.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${cormorant.variable}`}>
      <body className="bg-[#0d1520] text-white antialiased">{children}</body>
    </html>
  );
}
