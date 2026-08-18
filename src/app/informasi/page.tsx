import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Flower from "@/components/Flower";

export const dynamic = "force-dynamic";

export default async function InformasiPage() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Informasi"
        title="Berita & Artikel"
        description="Berita, artikel, dan informasi terbaru seputar TK Melati"
      />
      {articles.length === 0 ? (
        <div className="paper-card mx-auto max-w-xl p-10 text-center">
          <p className="text-ink-soft">Belum ada berita — segera hadir.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link key={a.id} href={`/berita/${a.slug}`} className="paper-card group block overflow-hidden">
              {a.image ? (
                <img src={a.image} alt={a.title} className="h-44 w-full object-cover" />
              ) : (
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-leaf/25 to-sky/25">
                  <Flower className="h-14 w-14" color="#4E7D5C" />
                </div>
              )}
              <div className="p-5">
                <p className="text-xs text-ink-soft">
                  {new Date(a.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <h3 className="mt-1.5 line-clamp-2 font-display font-bold text-ink transition-colors hover:text-leaf-dark">
                  {a.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{a.excerpt}</p>
                <p className="mt-3 text-sm font-semibold text-leaf">Baca selengkapnya →</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
