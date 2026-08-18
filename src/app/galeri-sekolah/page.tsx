import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/PageHeader";
import Flower from "@/components/Flower";
import GaleriClient from "./GaleriClient";

export const dynamic = "force-dynamic";

export default async function GaleriPage() {
  const items = await prisma.galleryItem.findMany({ orderBy: { createdAt: "desc" } });

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
        <PageHeader
          eyebrow="Galeri"
          title="Galeri Sekolah"
          description="Dokumentasi kegiatan dan momen-momen berharga di TK Melati"
        />
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <Flower className="h-16 w-16" color="#F0A63B" />
          <p className="font-medium text-ink-soft">Belum ada foto — segera hadir.</p>
        </div>
      </div>
    );
  }

  return <GaleriClient items={items} />;
}
