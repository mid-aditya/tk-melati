import Link from "next/link";

export default function PPDBPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">PSB 2025 — Penerimaan Siswa Baru</h1>
        <div className="w-20 h-1 bg-red rounded mb-8" />
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-navy font-bold text-xl mb-3">Informasi Pendaftaran</h2>
            <p className="text-gray-600">TK Melati membuka pendaftaran siswa baru untuk tahun ajaran 2025/2026. Kami menerima anak-anak usia 4-6 tahun untuk bergabung bersama kami.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h3 className="font-semibold text-navy mb-2">Persyaratan</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Fotokopi Akta Kelahiran</li>
                <li>Fotokopi Kartu Keluarga</li>
                <li>Pas foto 3x4 (2 lembar)</li>
                <li>Mengisi formulir pendaftaran</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h3 className="font-semibold text-navy mb-2">Alur Pendaftaran</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Mengambil dan mengisi formulir</li>
                <li>Melengkapi berkas persyaratan</li>
                <li>Verifikasi berkas</li>
                <li>Pengumuman hasil seleksi</li>
              </ul>
            </div>
          </div>
          <div className="bg-red/5 border border-red/20 rounded-xl p-5">
            <p className="font-semibold text-navy mb-1">Hubungi Kami</p>
            <p className="text-sm text-gray-600">Untuk informasi lebih lanjut, silakan hubungi kami di <a href="tel:089673348218" className="text-navy hover:underline">089673348218</a> atau datang langsung ke sekolah.</p>
          </div>
          <Link href="https://wa.me/6289673348218" target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all">
            Daftar via WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
