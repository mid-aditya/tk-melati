import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Flower from "@/components/Flower";

export const dynamic = "force-dynamic";

const FALLBACK =
  "Assalamualaikum warahmatullahi wabarakatuh.\n\nPuji syukur kehadirat Allah SWT yang telah melimpahkan rahmat dan karunia-Nya kepada kita semua. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad SAW.\n\nSelamat datang di website resmi TK Melati. Website ini kami hadirkan sebagai sarana informasi dan komunikasi antara sekolah dengan orang tua siswa, alumni, dan masyarakat luas.\n\nTK Melati berkomitmen memberikan pendidikan terbaik bagi putra-putri Anda. Kami percaya setiap anak memiliki potensi unik yang perlu dikembangkan dengan pendekatan yang tepat.\n\nDengan tenaga pendidik yang profesional dan berpengalaman, kami menciptakan lingkungan belajar yang aman, nyaman, dan menyenangkan. Melalui kurikulum yang terintegrasi dan kegiatan yang variatif, kami mengembangkan aspek kognitif, afektif, dan psikomotorik anak secara holistik.\n\nTerima kasih atas kepercayaan yang diberikan kepada kami. Mari bersama-sama kita bimbing anak-anak kita menuju masa depan yang cerah.\n\nWassalamualaikum warahmatullahi wabarakatuh.";

export default async function SambutanPage() {
  const [block, config] = await Promise.all([
    prisma.contentBlock.findUnique({ where: { key: "sambutan" } }),
    prisma.siteConfig.findFirst(),
  ]);
  const body = block?.body || FALLBACK;
  const paragraphs = body
    .split("\n\n")
    .map((p: string) => p.trim())
    .filter(Boolean);
  const principalName = config?.principalName || "Kepala Sekolah";
  const principalPhoto = config?.principalPhoto;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Sambutan"
        title="Sambutan Kepala Sekolah"
        description="Kata sambutan dari pimpinan TK Melati"
      />
      <div className="max-w-3xl mx-auto">
        {principalPhoto ? (
          <img
            src={principalPhoto}
            alt={`Kepala Sekolah TK Melati — ${principalName}`}
            className="w-full rounded-3xl border-2 border-ink/10 shadow-paper"
          />
        ) : (
          <div className="flex h-56 w-full items-center justify-center rounded-3xl border-2 border-ink/10 bg-gradient-to-br from-sky/30 to-sky/10 shadow-paper">
            <Flower className="h-20 w-20" color="#8FC1D9" />
          </div>
        )}
        <div className="paper-card mt-8 p-6 md:p-8">
          <div className="article-body">
            {paragraphs.map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-ink/10 shadow-paper">
            {principalPhoto ? (
              <img src={principalPhoto} alt={principalName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-sun/20">
                <Flower className="h-8 w-8" color="#F0A63B" />
              </div>
            )}
          </div>
          <div>
            <p className="font-display text-lg font-bold text-ink">{principalName}</p>
            <p className="text-sm text-ink-soft">Kepala Sekolah TK Melati</p>
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link href="/" className="sticker-btn rounded-xl bg-white px-8 py-3 text-ink">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
