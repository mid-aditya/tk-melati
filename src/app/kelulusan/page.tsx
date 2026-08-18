import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

const FALLBACK =
  "Informasi mengenai kelulusan siswa TK Melati akan diumumkan melalui website ini. Silakan cek secara berkala untuk informasi terbaru.\n\nPengumuman kelulusan akan disampaikan setelah seluruh proses pembelajaran dan evaluasi selesai.";

export default async function KelulusanPage() {
  const block = await prisma.contentBlock.findUnique({ where: { key: "kelulusan" } });
  const body = block?.body || FALLBACK;
  const paragraphs = body
    .split("\n\n")
    .map((p: string) => p.trim())
    .filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Kelulusan"
        title="Informasi Kelulusan"
        description="Informasi resmi mengenai kelulusan siswa TK Melati"
      />
      <div className="max-w-3xl mx-auto">
        <div className="paper-card p-6 md:p-8">
          <div className="article-body">
            {paragraphs.map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="mt-6 rounded-2xl border-2 border-sun/40 bg-sun/15 p-4 text-sm font-medium text-ink">
          Pantau halaman ini secara berkala.
        </div>
      </div>
    </div>
  );
}
