import { prisma } from "@/lib/prisma";
import { Activity } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EkstrakurikulerPage() {
  const ekskuls = await prisma.extracurricular.findMany();
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Ekstrakurikuler</h1>
        <div className="w-20 h-1 bg-red rounded mb-4" />
        <p className="text-gray-500 mb-8">Ekstrakurikuler yang ada di Sekolah kami</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ekskuls.map((e) => (
            <div key={e.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <img src={`https://picsum.photos/seed/ekskul-${e.slug}/600/400`} alt={e.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Activity size={18} className="text-red" />
                  <h3 className="font-semibold text-gray-800">{e.name}</h3>
                </div>
                <p className="text-sm text-gray-500">{e.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
