import Link from "next/link";

export default function KontakPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Kontak</h1>
        <div className="w-20 h-1 bg-red rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-navy mb-4">Alamat</h3>
              <p className="text-gray-600">Kp. Cipayung Girang RT 002 RW 006<br />Ds. Cipayung, Kec. Megamendung<br />Kab. Bogor</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-navy mb-4">Kontak</h3>
              <p className="text-gray-600 mb-2">Telepon: <a href="tel:089673348218" className="text-navy hover:underline">089673348218</a></p>
              <p className="text-gray-600">Email: <a href="mailto:tk.melati1978@gmail.com" className="text-navy hover:underline">tk.melati1978@gmail.com</a></p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-navy mb-4">Media Sosial</h3>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/tk_melati_cipayunggirang" target="_blank" rel="noopener" className="px-4 py-2 bg-gray-200 rounded-lg text-sm hover:bg-navy hover:text-white transition-all">Instagram</a>
                <a href="https://www.youtube.com/@tkmelati1978" target="_blank" rel="noopener" className="px-4 py-2 bg-gray-200 rounded-lg text-sm hover:bg-navy hover:text-white transition-all">YouTube</a>
                <a href="https://www.tiktok.com/@tkmelati.cipayunggirang" target="_blank" rel="noopener" className="px-4 py-2 bg-gray-200 rounded-lg text-sm hover:bg-navy hover:text-white transition-all">TikTok</a>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-100 h-[400px] bg-gray-200 flex items-center justify-center">
            <p className="text-gray-500 text-sm">Map will be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
