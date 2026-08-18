import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export default async function AgendaPage() {
  const events = await prisma.event.findMany({ orderBy: { date: "desc" } });

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Agenda"
        title="Agenda Kegiatan"
        description="Agenda kegiatan sesuai kalender pendidikan"
      />
      <div className="max-w-3xl mx-auto space-y-4">
        {events.length === 0 ? (
          <div className="paper-card p-10 text-center">
            <p className="text-ink-soft">Belum ada agenda kegiatan — segera hadir.</p>
          </div>
        ) : (
          events.map((e) => (
            <div key={e.id} className="paper-card flex items-center gap-4 p-4 md:p-5">
              <div className="shrink-0 rounded-2xl border-2 border-ink bg-sun px-4 py-2 text-center shadow-sticker">
                <p className="text-2xl font-bold leading-none text-ink">
                  {new Date(e.date).getDate()}
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase text-ink/70">
                  {new Date(e.date).toLocaleDateString("id-ID", { month: "short" })}
                </p>
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-ink">{e.title}</p>
                <p className="mt-0.5 text-sm text-ink-soft">
                  {new Date(e.date).toLocaleDateString("id-ID", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
