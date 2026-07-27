import { prisma } from "@/lib/prisma";
import GaleriClient from "./GaleriClient";

export const dynamic = "force-dynamic";

export default async function GaleriPage() {
  const items = await prisma.galleryItem.findMany({ orderBy: { createdAt: "desc" } });

  if (items.length === 0) {
    // fallback defaults
    const defaults = [
      { src: "https://picsum.photos/seed/galeri1/600/600", caption: "Kegiatan Belajar Mengajar", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri2/600/600", caption: "Kegiatan Outbound", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri3/600/600", caption: "Pentas Seni", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri4/600/600", caption: "Kunjungan Edukasi", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri5/600/600", caption: "Upacara Bendera", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri6/600/600", caption: "Kegiatan Olahraga", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri7/600/600", caption: "Lomba Mewarnai", category: "siswa" },
      { src: "https://picsum.photos/seed/galeri8/600/600", caption: "Kegiatan Keagamaan", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri9/600/600", caption: "Perpisahan Kelas", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri10/600/600", caption: "Hari Kemerdekaan", category: "Acara" },
      { src: "https://picsum.photos/seed/galeri11/600/600", caption: "Kegiatan Membaca", category: "kegiatan" },
      { src: "https://picsum.photos/seed/galeri12/600/600", caption: "Bermain di Taman", category: "siswa" },
    ];
    return <GaleriClient items={defaults.map((d, i) => ({ ...d, id: String(i) }))} />;
  }

  return <GaleriClient items={items} />;
}
