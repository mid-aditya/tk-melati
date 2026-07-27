import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function GuruPage() {
  const teachers = await prisma.teacher.findMany();
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Staf Pengajar</h1>
        <div className="w-20 h-1 bg-red rounded mb-4" />
        <p className="text-gray-500 mb-8">Staf tenaga pengajar pada sekolah kami</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teachers.map((t) => (
            <div key={t.id} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="w-20 h-20 bg-navy/5 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-navy">{t.name.charAt(0)}</span>
              </div>
              <h3 className="font-semibold text-gray-800">{t.name}</h3>
              <p className="text-sm text-gray-400 mt-1">{t.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
