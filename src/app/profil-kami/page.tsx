import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Flower from "@/components/Flower";

export const dynamic = "force-dynamic";

const FALLBACK =
  "TK Melati adalah lembaga pendidikan anak usia dini yang berlokasi di Kp. Cipayung Girang, Ds. Cipayung, Kec. Megamendung, Kab. Bogor.\n\nKami berkomitmen memberikan pendidikan yang berkualitas dengan mengedepankan nilai-nilai karakter, kreativitas, dan kemandirian pada anak usia dini.\n\nDengan tenaga pendidik yang profesional dan berpengalaman, kami menciptakan lingkungan belajar yang aman, nyaman, dan menyenangkan bagi setiap peserta didik.\n\nVisi kami adalah mencetak generasi yang cerdas, kreatif, dan berakhlak mulia. Misi kami adalah memberikan pendidikan anak usia dini yang holistik dan berkesinambungan.";

export default async function ProfilKamiPage() {
  const [block, config] = await Promise.all([
    prisma.contentBlock.findUnique({ where: { key: "profil" } }),
    prisma.siteConfig.findFirst(),
  ]);
  const body = block?.body || FALLBACK;
  const paragraphs = body
    .split("\n\n")
    .map((p: string) => p.trim())
    .filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Profil"
        title="Profil Kami"
        description="Mengenal lebih dekat TK Melati"
      />
      <div className="grid items-start gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className="article-body">
          {paragraphs.map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="md:sticky md:top-8">
          <div className="paper-card p-6 text-center">
            <Flower className="mx-auto h-12 w-12" color="#4E7D5C" />
            <p className="mt-3 font-display text-xl font-bold text-ink">Sejak 1978</p>
            {config?.principalName && (
              <p className="mt-1 text-sm text-ink-soft">{config.principalName}</p>
            )}
            <div className="mt-6 space-y-3">
              <Link
                href="/sambutan-kepala-sekolah"
                className="sticker-btn w-full rounded-xl bg-sun px-4 py-2.5 text-ink"
              >
                Sambutan Kepala Sekolah
              </Link>
              <Link
                href="/staf-pengajar"
                className="sticker-btn w-full rounded-xl bg-white px-4 py-2.5 text-ink"
              >
                Staf Pengajar
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
