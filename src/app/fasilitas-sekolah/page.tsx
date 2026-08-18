import { prisma } from "@/lib/prisma";
import {
  BookOpen,
  Building2,
  FlaskConical,
  Monitor,
  Moon,
  Music,
  Palette,
  Trees,
  Volleyball,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

const iconColors = ["#4E7D5C", "#F0A63B", "#DE5A4C", "#8FC1D9"];

function iconFor(name: string) {
  const n = name.toLowerCase();
  if (n.includes("buku") || n.includes("perpustakaan")) return BookOpen;
  if (n.includes("lab")) return FlaskConical;
  if (n.includes("komputer")) return Monitor;
  if (n.includes("olahraga") || n.includes("lapangan")) return Volleyball;
  if (n.includes("seni")) return Palette;
  if (n.includes("musik")) return Music;
  if (n.includes("taman")) return Trees;
  if (n.includes("masjid")) return Moon;
  return Building2;
}

export default async function FasilitasPage() {
  const facilities = await prisma.facility.findMany();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Fasilitas"
        title="Fasilitas Sekolah"
        description="Sarana dan prasarana untuk mendukung kegiatan belajar mengajar"
      />
      {facilities.length === 0 ? (
        <div className="paper-card mx-auto max-w-xl p-10 text-center">
          <p className="text-ink-soft">Belum ada fasilitas — segera hadir.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f, i) => {
            const Icon = iconFor(f.name);
            const color = iconColors[i % iconColors.length];
            return (
              <div key={f.id} className="paper-card overflow-hidden">
                {f.image ? (
                  <img src={f.image} alt={f.name} className="h-44 w-full object-cover" />
                ) : (
                  <div className="px-6 pt-6">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink/10"
                      style={{ backgroundColor: `${color}1F`, color }}
                    >
                      <Icon size={24} />
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-ink">{f.name}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">{f.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
