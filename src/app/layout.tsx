import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Taman Kanak-kanak Melati — Website Resmi Taman Kanak-kanak Melati",
  description: "Website resmi Taman Kanak-kanak Melati. Sekolah TK terbaik di Megamendung, Bogor.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
