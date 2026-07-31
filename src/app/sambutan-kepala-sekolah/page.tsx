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
        {/* Back link */}
        <Link href="/" className="inline-flex items-center gap-1.5 text-navy font-semibold text-sm mb-6 hover:gap-2 transition-all">
          <i className="fas fa-arrow-left" style={{ fontSize: "0.7rem" }}></i> Kembali ke Beranda
        </Link>

        {/* Page header */}
        <div className="mb-8">
          <div className="section-label">Sambutan</div>
          <h1 className="text-navy font-bold text-3xl md:text-4xl mb-2">Sambutan Kepala Sekolah</h1>
          <p className="text-gray-500 text-sm">Kata sambutan dari pimpinan Taman Kanak-kanak Melati</p>
        </div>

        {/* Content card */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
          {/* Photo section */}
          <div className="relative h-72 md:h-80 bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden">
            <img
              src={config.principalPhoto || "https://picsum.photos/seed/kepsek-tk-melati/960/400"}
              alt="Kepala Sekolah TK Melati"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent"></div>
            {/* Name badge */}
            <div className="absolute bottom-5 left-6 md:left-8 flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center shadow-lg border-[3px] border-white shrink-0 overflow-hidden">
                {config.principalPhoto ? (
                  <img src={config.principalPhoto} alt={config.principalName || "Kepsek"} className="w-full h-full object-cover" />
                ) : (
                  <i className="fas fa-user text-white text-lg"></i>
                )}
              </div>
              <div>
                <div className="text-navy font-bold text-lg">{config.principalName || "Kepala Sekolah"}</div>
                <div className="text-gray-500 text-xs">Kepala Sekolah TK Melati</div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="p-6 md:p-8 lg:p-10">
            {/* Opening */}
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              {config.welcomeMsg || "Selamat datang di Taman Kanak-kanak Melati."}
            </p>

            <div className="w-10 h-[3px] bg-gradient-to-r from-amber-400 to-amber-300 rounded mb-6"></div>

            {/* Formal greeting */}
            <div className="space-y-3.5 text-gray-700 text-sm leading-relaxed">
              <p>Assalamualaikum warahmatullahi wabarakatuh,</p>
              <p>Puji syukur kehadirat Allah SWT yang telah melimpahkan rahmat dan karunia-Nya kepada kita semua. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad SAW.</p>
              <p>Selamat datang di website resmi TK Melati. Website ini kami hadirkan sebagai sarana informasi dan komunikasi antara sekolah dengan orang tua siswa, alumni, dan masyarakat luas.</p>
              <p>TK Melati berkomitmen untuk memberikan pendidikan terbaik bagi putra-putri Anda. Kami percaya bahwa setiap anak memiliki potensi unik yang perlu dikembangkan dengan pendekatan yang tepat.</p>
              <p>Dengan tenaga pendidik yang profesional dan berpengalaman, kami menciptakan lingkungan belajar yang aman, nyaman, dan menyenangkan. Melalui kurikulum yang terintegrasi dan kegiatan yang variatif, kami berusaha mengembangkan aspek kognitif, afektif, dan psikomotorik anak secara holistik.</p>
              <p>Terima kasih atas kepercayaan yang diberikan kepada kami. Mari bersama-sama kita bimbing anak-anak kita menuju masa depan yang cerah.</p>
            </div>

            <div className="w-10 h-[3px] bg-gradient-to-r from-amber-400 to-amber-300 rounded my-7"></div>

            {/* Closing */}
            <p className="text-gray-700 text-sm leading-relaxed mb-6">Wassalamualaikum warahmatullahi wabarakatuh,</p>

            {/* Signature */}
            <div className="flex items-center gap-3.5 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center shrink-0 overflow-hidden">
                {config.principalPhoto ? (
                  <img src={config.principalPhoto} alt={config.principalName || "Kepsek"} className="w-full h-full object-cover" />
                ) : (
                  <i className="fas fa-pen-fancy text-amber-400 text-sm"></i>
                )}
              </div>
              <div>
                <div className="text-navy font-bold text-sm">{config.principalName || "Kepala Sekolah"}</div>
                <div className="text-gray-500 text-xs">Kepala Sekolah Taman Kanak-kanak Melati</div>
              </div>
            </div>
          </div>
        </div>

        {/* Back to home */}
        <div className="text-center mt-10">
          <Link href="/" className="inline-flex items-center gap-2 bg-navy text-white font-semibold text-sm px-7 py-2.5 rounded-full hover:bg-navy-dark transition-all">
            <i className="fas fa-home text-xs"></i> Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
