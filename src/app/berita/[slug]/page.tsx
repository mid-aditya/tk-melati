import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import Flower from "@/components/Flower";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <div className="max-w-3xl mx-auto">
        <Link href="/informasi" className="mb-6 inline-block text-leaf font-semibold hover:underline">
          ← Kembali ke Informasi
        </Link>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-ink">{article.title}</h1>
        <p className="mt-3 mb-8 text-sm text-ink-soft">
          {new Date(article.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="w-full rounded-3xl border-2 border-ink/10 shadow-paper mb-8"
          />
        ) : (
          <div className="mb-8 flex h-56 w-full items-center justify-center rounded-3xl border-2 border-ink/10 bg-gradient-to-br from-leaf/25 to-sky/25 shadow-paper">
            <Flower className="h-16 w-16" color="#4E7D5C" />
          </div>
        )}
        <div className="article-body">
          {article.content.split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
