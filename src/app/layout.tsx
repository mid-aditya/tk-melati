import type { Metadata } from "next";
import { Baloo_2, Quicksand } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

const display = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TK Melati — Taman Kanak-kanak Cipayung Girang",
    template: "%s — TK Melati",
  },
  description:
    "Website resmi Taman Kanak-kanak Melati, Cipayung Girang, Megamendung, Bogor. Tempat bermain dan belajar anak usia dini yang aman, nyaman, dan menyenangkan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
