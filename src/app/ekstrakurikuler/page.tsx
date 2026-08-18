import { prisma } from "@/lib/prisma";
import { Circle, Star, Trophy, Volleyball, Waves } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

const iconColors = ["#4E7D5C", "#F0A63B", "#DE5A4C", "#8FC1D9"];

function iconFor(name: string) {
  const n = name.toLowerCase();
  if (n.includes("renang")) return Waves;
  if (n.includes("tenis")) return Circle;
  if (n.includes("volly") || n.includes("voli")) return Volleyball;
  if (n.includes("basket")) return Trophy;
  return Star;
}

export default async function EkstrakurikulerPage() {
  const extracurriculars = await prisma.extracurricular.findMany();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Kegiatan"
        title="Ekstrakurikuler"
        description="Kegiatan ekstrakurikuler untuk mengembangkan bakat dan minat siswa"
      />
      {extracurriculars.length === 0 ? (
        <div className="paper-card mx-auto max-w-xl p-10 text-center">
          <p className="text-ink-soft">Belum ada ekstrakurikuler — segera hadir.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {extracurriculars.map((e, i) => {
            const Icon = iconFor(e.name);
            const color = iconColors[i % iconColors.length];
            return (
              <div key={e.id} className="paper-card p-6">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink/10"
                  style={{ backgroundColor: `${color}1F`, color }}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{e.name}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{e.description}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
