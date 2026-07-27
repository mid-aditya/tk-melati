import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProfilKamiPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Profil Kami</h1>
        <div className="w-20 h-1 bg-red rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <img src="https://picsum.photos/seed/profil-tk/800/600" alt="TK Melati" className="rounded-xl w-full shadow-lg" />
          </div>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>TK Melati adalah lembaga pendidikan anak usia dini yang berlokasi di Kp. Cipayung Girang, Ds. Cipayung, Kec. Megamendung, Kab. Bogor.</p>
            <p>Kami berkomitmen untuk memberikan pendidikan yang berkualitas dengan mengedepankan nilai-nilai karakter, kreativitas, dan kemandirian pada anak usia dini.</p>
            <p>Dengan tenaga pendidik yang profesional dan berpengalaman, kami menciptakan lingkungan belajar yang aman, nyaman, dan menyenangkan bagi setiap peserta didik.</p>
            <p>Visi kami adalah mencetak generasi yang cerdas, kreatif, dan berakhlak mulia. Misi kami adalah memberikan pendidikan anak usia dini yang holistik dan berkesinambungan.</p>
            <Link href="/sambutan-kepala-sekolah" className="inline-flex items-center gap-1 text-navy font-semibold hover:gap-2 transition-all mt-4">Baca Sambutan Kepala Sekolah <ArrowRight size={14} /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
