import { motion } from 'framer-motion';
import {
  FaShieldAlt, FaLock, FaUserSecret, FaCookie,
  FaEnvelope, FaFileContract, FaCheckCircle,
} from 'react-icons/fa';
import { siteConfig } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

const sections = [
  {
    id: 'pendahuluan',
    icon: FaShieldAlt,
    title: 'Pendahuluan',
    content: `Kebijakan Privasi ini menjelaskan bagaimana ${siteConfig.name} mengumpulkan, menggunakan, mengungkapkan, dan melindungi informasi pribadi Anda saat mengunjungi website kami. Dengan menggunakan website ini, Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan kebijakan ini.`,
  },
  {
    id: 'informasi-dikumpulkan',
    icon: FaUserSecret,
    title: 'Informasi yang Kami Kumpulkan',
    content: 'Kami dapat mengumpulkan beberapa jenis informasi berikut:',
    items: [
      'Informasi identitas pribadi (nama, alamat email, nomor telepon) yang Anda berikan secara sukarela melalui formulir kontak atau pendaftaran',
      'Informasi akademik terkait anak (nama, usia, data pendaftaran) yang diberikan saat proses PPDB',
      'Data penggunaan website seperti alamat IP, jenis browser, halaman yang dikunjungi, dan waktu akses',
      'Cookie dan teknologi pelacakan serupa untuk meningkatkan pengalaman pengguna',
    ],
  },
  {
    id: 'penggunaan-informasi',
    icon: FaLock,
    title: 'Penggunaan Informasi',
    content: 'Informasi yang kami kumpulkan digunakan untuk:',
    items: [
      'Memproses pendaftaran dan administrasi PPDB',
      'Menghubungi Anda terkait informasi sekolah, kegiatan, dan pengumuman penting',
      'Meningkatkan kualitas layanan dan pengalaman pengguna website',
      'Menganalisis tren penggunaan website untuk pengembangan fitur',
      'Memenuhi kewajiban hukum dan peraturan yang berlaku',
    ],
  },
  {
    id: 'perlindungan-data',
    icon: FaLock,
    title: 'Perlindungan Data',
    content: `Kami berkomitmen untuk melindungi keamanan informasi pribadi Anda. Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang sesuai untuk melindungi data pribadi dari akses tidak sah, perubahan, pengungkapan, atau perusakan. Langkah-langkah tersebut meliputi enkripsi data, firewall, dan kontrol akses yang ketat.`,
  },
  {
    id: 'pengungkapan-pihak-ketiga',
    icon: FaFileContract,
    title: 'Pengungkapan kepada Pihak Ketiga',
    content: 'Kami tidak menjual, memperdagangkan, atau mentransfer informasi pribadi Anda kepada pihak ketiga tanpa persetujuan Anda, kecuali dalam situasi berikut:',
    items: [
      'Penyedia layanan tepercaya yang membantu kami mengoperasikan website dan menjalankan kegiatan sekolah, dengan kewajiban menjaga kerahasiaan data',
      'Jika diwajibkan oleh hukum atau peraturan yang berlaku',
      'Untuk melindungi hak, properti, atau keamanan sekolah, pengguna, atau pihak lain',
    ],
  },
  {
    id: 'cookie',
    icon: FaCookie,
    title: 'Penggunaan Cookie',
    content: `Website kami menggunakan cookie untuk meningkatkan pengalaman pengguna. Cookie adalah file kecil yang disimpan di perangkat Anda yang memungkinkan kami mengenali browser Anda dan mengingat preferensi tertentu. Anda dapat mengatur browser Anda untuk menolak cookie atau memberi peringatan saat cookie dikirimkan. Namun, beberapa fitur website mungkin tidak berfungsi dengan baik tanpa cookie.`,
  },
  {
    id: 'hak-anda',
    icon: FaCheckCircle,
    title: 'Hak Anda',
    content: 'Anda memiliki hak-hak berikut terkait data pribadi Anda:',
    items: [
      'Hak untuk mengakses data pribadi yang kami simpan',
      'Hak untuk memperbaiki data yang tidak akurat atau tidak lengkap',
      'Hak untuk menghapus data pribadi Anda dalam kondisi tertentu',
      'Hak untuk membatasi atau menolak pemrosesan data',
      'Hak untuk menarik persetujuan yang telah diberikan sebelumnya',
    ],
  },
  {
    id: 'kontak',
    icon: FaEnvelope,
    title: 'Hubungi Kami',
    content: `Jika Anda memiliki pertanyaan, kekhawatiran, atau permintaan terkait Kebijakan Privasi ini atau praktik data kami, silakan hubungi kami melalui:`,
    contact: true,
  },
];

export default function PrivacyPolicy() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-secondary-light rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Kebijakan Privasi
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Kebijakan Privasi
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6 mb-6" />
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Komitmen kami dalam melindungi dan menghormati privasi data pribadi Anda
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTENT SECTIONS ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Last Updated */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-gray-400 text-sm">
              Terakhir diperbarui: 1 Januari 2025
            </p>
          </motion.div>

          <div className="space-y-8">
            {sections.map((section, i) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.id}
                  id={section.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="text-white text-lg" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-2xl font-bold text-gray-800 font-display mb-4">
                        {section.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed mb-4">{section.content}</p>

                      {section.items && section.items.length > 0 && (
                        <ul className="space-y-3">
                          {section.items.map((item, ii) => (
                            <li key={ii} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
                              <FaCheckCircle className="text-secondary mt-0.5 shrink-0 text-xs" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.contact && (
                        <div className="mt-4 p-5 rounded-2xl bg-cream border border-gray-100">
                          <div className="space-y-2 text-sm text-gray-600">
                            <p>
                              <span className="font-semibold text-gray-700">Email:</span>{' '}
                              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                                {siteConfig.email}
                              </a>
                            </p>
                            <p>
                              <span className="font-semibold text-gray-700">Telepon:</span>{' '}
                              <a href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`} className="text-primary hover:underline">
                                {siteConfig.phone}
                              </a>
                            </p>
                            <p>
                              <span className="font-semibold text-gray-700">Alamat:</span>{' '}
                              {siteConfig.address}, {siteConfig.city}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Footer note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12 p-6 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10"
          >
            <FaShieldAlt className="text-primary/30 text-3xl mx-auto mb-3" />
            <p className="text-gray-500 text-sm">
              Kebijakan privasi ini berlaku efektif sejak tanggal yang tercantum di atas.
              {siteConfig.name} berhak memperbarui kebijakan ini sewaktu-waktu. Perubahan akan
              diumumkan melalui halaman ini.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
