import Link from "next/link";
import { Instagram, Youtube, Music2, MapPin, Phone, Mail } from "lucide-react";
import { prisma } from "@/lib/prisma";
import Flower from "./Flower";

const fallback = {
  address: "Kp. Cipayung Girang RT 002 RW 006, Ds. Cipayung, Kec. Megamendung, Kab. Bogor",
  phone: "089673348218",
  email: "tk.melati1978@gmail.com",
  instagramUrl: "https://www.instagram.com/tk_melati_cipayunggirang",
  youtubeUrl: "https://www.youtube.com/@tkmelati1978",
  tiktokUrl: "https://www.tiktok.com/@tkmelati.cipayunggirang",
};

export default async function Footer() {
  const config = (await prisma.siteConfig.findFirst().catch(() => null)) || {};
  const c = { ...fallback, ...config };

  return (
    <footer className="mt-20 border-t-2 border-ink/10 bg-paperDark">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sticker">
                <Flower className="h-6 w-6" color="#4E7D5C" />
              </span>
              <span className="font-display text-xl font-bold">TK Melati</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Taman Kanak-kanak Melati — tempat bermain dan belajar anak usia dini di Cipayung
              Girang, Megamendung, Bogor. Sejak 1978.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={c.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink-soft transition-colors hover:text-leaf-dark"
              >
                <Instagram size={18} />
              </a>
              <a
                href={c.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink-soft transition-colors hover:text-berry"
              >
                <Youtube size={18} />
              </a>
              <a
                href={c.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink-soft transition-colors hover:text-ink"
              >
                <Music2 size={18} />
              </a>
            </div>
          </div>

          {/* Profil */}
          <div>
            <h3 className="font-display text-base font-bold">Profil</h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              <Link href="/profil-kami" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Profil Sekolah
              </Link>
              <Link href="/sambutan-kepala-sekolah" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Sambutan Kepala Sekolah
              </Link>
              <Link href="/staf-pengajar" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Staf Pengajar
              </Link>
              <Link href="/fasilitas-sekolah" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Fasilitas
              </Link>
              <Link href="/ekstrakurikuler" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Ekstrakurikuler
              </Link>
            </div>
          </div>

          {/* Informasi */}
          <div>
            <h3 className="font-display text-base font-bold">Informasi</h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              <Link href="/informasi" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Berita & Artikel
              </Link>
              <Link href="/agenda-kami" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Agenda
              </Link>
              <Link href="/galeri-sekolah" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Galeri
              </Link>
              <Link href="/kelulusan" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Kelulusan
              </Link>
              <Link href="/ppdb" className="text-ink-soft transition-colors hover:text-leaf-dark">
                Penerimaan Siswa Baru
              </Link>
            </div>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-display text-base font-bold">Kontak</h3>
            <div className="mt-4 space-y-3 text-sm text-ink-soft">
              <p className="flex gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-berry" />
                <span>{c.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={17} className="shrink-0 text-berry" />
                <a href={`tel:${c.phone}`} className="transition-colors hover:text-leaf-dark">
                  {c.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail size={17} className="shrink-0 text-berry" />
                <a href={`mailto:${c.email}`} className="transition-colors hover:text-leaf-dark">
                  {c.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Signature flower row */}
        <div className="mt-12 flex items-center justify-center gap-6 opacity-50" aria-hidden="true">
          <Flower className="h-6 w-6" color="#DE5A4C" />
          <Flower className="h-5 w-5" color="#F0A63B" />
          <Flower className="h-6 w-6" color="#4E7D5C" />
          <Flower className="h-5 w-5" color="#F0A63B" />
          <Flower className="h-6 w-6" color="#DE5A4C" />
        </div>
      </div>

      <div className="border-t border-ink/10 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-ink-soft md:px-6">
          <span>© {new Date().getFullYear()} TK Melati. All rights reserved.</span>
          <span>Dibuat dengan ♥ untuk pendidikan anak</span>
        </div>
      </div>
    </footer>
  );
}
