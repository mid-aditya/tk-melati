import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

const avatarColors = ["#4E7D5C", "#F0A63B", "#DE5A4C", "#8FC1D9", "#3B6349"];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function colorFor(name: string) {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return avatarColors[sum % avatarColors.length];
}

export default async function StafPengajarPage() {
  const teachers = await prisma.teacher.findMany();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Tim Kami"
        title="Staf Pengajar"
        description="Tenaga pendidik yang profesional dan berpengalaman"
      />
      {teachers.length === 0 ? (
        <div className="paper-card mx-auto max-w-xl p-10 text-center">
          <p className="text-ink-soft">Belum ada data staf pengajar — segera hadir.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {teachers.map((t) => {
            const color = colorFor(t.name);
            return (
              <div key={t.id} className="paper-card p-6 text-center">
                <div
                  className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-ink/10"
                  style={t.photo ? undefined : { backgroundColor: `${color}22`, color }}
                >
                  {t.photo ? (
                    <img src={t.photo} alt={t.name} className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-display text-2xl font-bold">{initials(t.name)}</span>
                  )}
                </div>
                <h3 className="font-semibold text-ink">{t.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{t.title}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
