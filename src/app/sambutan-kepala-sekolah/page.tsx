import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WelcomePage() {
  const config = await prisma.siteConfig.findFirst();
  if (!config) notFound();

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <Link href="/" className="text-navy font-semibold text-sm mb-6 inline-block hover:underline">← Kembali ke Beranda</Link>
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-2">Sambutan Kepala Sekolah</h1>
        <p className="text-red font-semibold text-sm uppercase tracking-wider mb-6">{config.principalName}</p>
        <div className="w-20 h-1 bg-red rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-8 items-start mb-8">
          <img src="https://picsum.photos/seed/kepsek/600/700" alt="Kepala Sekolah" className="rounded-xl w-full shadow-lg" />
          <div className="text-gray-600 leading-relaxed space-y-4">
            <p>{config.welcomeMsg}</p>
            <p>Assalamualaikum warahmatullahi wabarakatuh,</p>
            <p>Puji syukur kehadirat Allah SWT yang telah melimpahkan rahmat dan karunia-Nya kepada kita semua. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad SAW.</p>
            <p>Selamat datang di website resmi TK Melati. Website ini kami hadirkan sebagai sarana informasi dan komunikasi antara sekolah dengan orang tua siswa, alumni, dan masyarakat luas.</p>
            <p>TK Melati berkomitmen untuk memberikan pendidikan terbaik bagi putra-putri Anda. Kami percaya bahwa setiap anak memiliki potensi unik yang perlu dikembangkan dengan pendekatan yang tepat.</p>
            <p>Terima kasih atas kepercayaan yang diberikan kepada kami. Mari bersama-sama kita bimbing anak-anak kita menuju masa depan yang cerah.</p>
            <p>Wassalamualaikum warahmatullahi wabarakatuh,</p>
            <p className="font-semibold text-navy mt-4">{config.principalName}<br /><span className="text-sm text-gray-400">Kepala Sekolah TK Melati</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
