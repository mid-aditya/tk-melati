import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function InformasiPage() {
  const articles = await prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Informasi</h1>
        <div className="w-20 h-1 bg-red rounded mb-4" />
        <p className="text-gray-500 mb-8">Berita, artikel & informasi sekolah kami</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <Link key={a.id} href={`/berita/${a.slug}`} className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
              {a.image && <img src={a.image} alt={a.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />}
              <div className="p-5">
                <p className="text-xs text-gray-400 mb-2">{new Date(a.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
                <h3 className="font-semibold text-gray-800 group-hover:text-navy transition-colors">{a.title}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
