import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/PageHeader";
import { Instagram, Mail, MapPin, Music2, Phone, Youtube } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function KontakPage() {
  const config = await prisma.siteConfig.findFirst();
  const address =
    config?.address || "Kp. Cipayung Girang RT 002 RW 006, Ds. Cipayung, Kec. Megamendung, Kab. Bogor";
  const phone = config?.phone || "089673348218";
  const email = config?.email || "tk.melati1978@gmail.com";
  const instagramUrl = config?.instagramUrl || "https://www.instagram.com/tk_melati_cipayunggirang";
  const youtubeUrl = config?.youtubeUrl || "https://www.youtube.com/@tkmelati1978";
  const tiktokUrl = config?.tiktokUrl || "https://www.tiktok.com/@tkmelati.cipayunggirang";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Kontak"
        title="Hubungi Kami"
        description="Silakan hubungi kami — kami siap membantu Anda"
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <div className="paper-card p-6">
            <h3 className="font-display text-lg font-bold text-ink">Alamat</h3>
            <p className="mt-3 flex items-start gap-3 text-ink/80">
              <MapPin size={20} className="mt-0.5 shrink-0 text-leaf" />
              {address}
            </p>
          </div>
          <div className="paper-card p-6">
            <h3 className="font-display text-lg font-bold text-ink">Kontak</h3>
            <div className="mt-3 space-y-3">
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-3 text-ink/80 hover:text-leaf"
              >
                <Phone size={20} className="shrink-0 text-leaf" />
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 text-ink/80 hover:text-leaf"
              >
                <Mail size={20} className="shrink-0 text-leaf" />
                {email}
              </a>
            </div>
          </div>
          <div className="paper-card p-6">
            <h3 className="font-display text-lg font-bold text-ink">Media Sosial</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-btn rounded-xl bg-white px-4 py-2 text-ink"
              >
                <Instagram size={16} />
                Instagram
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-btn rounded-xl bg-white px-4 py-2 text-ink"
              >
                <Youtube size={16} />
                YouTube
              </a>
              <a
                href={tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-btn rounded-xl bg-white px-4 py-2 text-ink"
              >
                <Music2 size={16} />
                TikTok
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 rounded-blob border-2 border-ink/10 bg-sky/20 p-8 text-center shadow-paper">
          <MapPin size={40} className="text-leaf" />
          <p className="font-display text-lg font-bold text-ink">TK Melati</p>
          <p className="max-w-xs text-sm text-ink/70">{address}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker-btn rounded-xl bg-white px-6 py-3 text-ink"
          >
            Buka di Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
