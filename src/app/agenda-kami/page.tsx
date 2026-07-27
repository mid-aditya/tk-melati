import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AgendaPage() {
  const events = await prisma.event.findMany({ orderBy: { date: "desc" } });
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Agenda</h1>
        <div className="w-20 h-1 bg-red rounded mb-4" />
        <p className="text-gray-500 mb-8">Agenda kegiatan dan aktifitas sesuai dengan kalender pendidikan</p>
        <div className="grid md:grid-cols-2 gap-4">
          {events.map((e) => (
            <div key={e.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="text-center shrink-0">
                <div className="text-red font-bold text-xl">{new Date(e.date).getDate()}</div>
                <div className="text-xs text-gray-400">{new Date(e.date).toLocaleDateString("id-ID", { month: "short" })}</div>
              </div>
              <div>
                <p className="font-semibold text-gray-800">{e.title}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(e.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
