import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) notFound();

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <Link href="/informasi" className="text-navy font-semibold text-sm mb-6 inline-block hover:underline">← Kembali ke Informasi</Link>
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-4">{article.title}</h1>
        <p className="text-sm text-gray-400 mb-6">{new Date(article.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
        {article.image && <img src={article.image} alt={article.title} className="w-full rounded-xl mb-8 shadow-md" />}
        <div className="prose prose-gray max-w-none leading-relaxed text-gray-700">
          {article.content.split("\n").map((p, i) => <p key={i} className="mb-4">{p}</p>)}
        </div>
      </div>
    </div>
  );
}
