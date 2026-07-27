export default function KelulusanPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Kelulusan</h1>
        <div className="w-20 h-1 bg-red rounded mb-8" />
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-navy font-bold text-xl mb-4">Informasi Kelulusan Siswa</h2>
          <p className="text-gray-600 mb-6">Informasi mengenai kelulusan siswa TK Melati akan diumumkan melalui website ini. Silakan cek secara berkala untuk informasi terbaru.</p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
            <strong>Pengumuman:</strong> Informasi kelulusan akan diumumkan setelah seluruh proses pembelajaran dan evaluasi selesai.
          </div>
        </div>
      </div>
    </div>
  );
}
