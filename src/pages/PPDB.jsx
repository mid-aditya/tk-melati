import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaUserGraduate, FaCalendarAlt, FaClipboardList, FaMoneyBillWave,
  FaFileUpload, FaCreditCard, FaCheckCircle, FaArrowRight,
  FaChild, FaVenusMars, FaMapMarkerAlt, FaUserTie, FaUser,
  FaPhoneAlt, FaEnvelope, FaGraduationCap, FaSearch, FaRegClock,
  FaUniversity, FaWallet, FaBuilding, FaMobileAlt, FaLandmark, FaPaperPlane,
} from 'react-icons/fa';
import { ppdbData, siteConfig } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

const stepIcons = [FaClipboardList, FaFileUpload, FaMoneyBillWave, FaCheckCircle, FaGraduationCap, FaUserGraduate, FaSearch];

const paymentIconMap = {
  FaUniversity: FaUniversity,
  FaWallet: FaWallet,
  FaBuilding: FaBuilding,
  FaMobileAlt: FaMobileAlt,
  FaLandmark: FaLandmark,
  FaCreditCard: FaCreditCard,
};

function resolvePaymentIcon(iconName) {
  return paymentIconMap[iconName] || FaUniversity;
}

export default function PPDB() {
  const [formStep, setFormStep] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [statusNIS, setStatusNIS] = useState('');
  const [statusResult, setStatusResult] = useState(null);

  const [formData, setFormData] = useState({
    namaAnak: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    alamat: '',
    namaAyah: '',
    namaIbu: '',
    noHp: '',
    email: '',
    programPilihan: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleStatusSearch = (e) => {
    e.preventDefault();
    if (statusNIS.trim()) {
      setStatusResult({
        nis: statusNIS,
        name: 'Budi Santoso',
        status: 'Diverifikasi',
        date: '15 Juni 2025',
        message: 'Berkas sedang dalam proses verifikasi oleh tim pendaftaran.',
      });
    }
  };

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-secondary-light rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Penerimaan Peserta Didik Baru
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              PPDB {ppdbData.currentYear}
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6 mb-6" />
            <p className="text-white/70 max-w-3xl mx-auto text-lg">
              Selamat datang di Penerimaan Peserta Didik Baru TK Melati. Bergabunglah dengan kami
              untuk memberikan pendidikan terbaik bagi buah hati Anda dalam lingkungan yang ceria,
              islami, dan penuh kasih sayang.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 min-w-[160px]">
                <p className="text-3xl font-bold text-white font-display">{ppdbData.quota}</p>
                <p className="text-white/60 text-sm mt-1">Kuota Tersedia</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 min-w-[160px]">
                <p className="text-3xl font-bold text-accent font-display">{ppdbData.registered}</p>
                <p className="text-white/60 text-sm mt-1">Pendaftar</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 min-w-[200px]">
                <p className="text-lg font-bold text-white font-display">
                  <FaRegClock className="inline mr-2 text-accent" />
                  {ppdbData.registrationPeriod}
                </p>
                <p className="text-white/60 text-sm mt-1">Periode Pendaftaran</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent-light text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5"
              >
                <FaUserGraduate /> Daftar Sekarang
              </button>
              <a
                href="#status"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300"
              >
                <FaSearch /> Cek Status Pendaftaran
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== REGISTRATION STEPS ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Alur Pendaftaran
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Langkah-Langkah Pendaftaran
            </h2>
            <div className="section-divider mt-4" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Ikuti langkah-langkah berikut untuk mendaftarkan buah hati Anda di TK Melati
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent rounded-full" />

            <div className="relative space-y-8 lg:space-y-0">
              {ppdbData.steps.map((step, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                const isLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={step.number}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className={`flex flex-col lg:flex-row items-center gap-6 lg:gap-0 ${i > 0 ? 'lg:mt-12' : ''}`}
                  >
                    <div className={`w-full lg:w-[calc(50%-30px)] ${isLeft ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8 lg:ml-auto'}`}>
                      <div className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 ${isLeft ? 'lg:mr-0' : 'lg:ml-0'}`}>
                        <div className={`flex items-center gap-4 mb-2 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-md">
                            <Icon className="text-white text-lg" />
                          </div>
                          <h3 className="text-lg font-bold text-gray-800 font-display">{step.title}</h3>
                        </div>
                        <p className={`text-gray-500 text-sm leading-relaxed ${isLeft ? 'lg:text-right' : ''}`}>
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Step number badge */}
                    <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30 shrink-0">
                      <span className="text-white font-bold text-xl font-display">{step.number}</span>
                    </div>

                    <div className="hidden lg:block w-[calc(50%-30px)]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== REQUIREMENTS ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Persyaratan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Persyaratan Pendaftaran
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ppdbData.requirements.map((req, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex items-start gap-4 p-5 rounded-2xl bg-cream border border-gray-100 hover:bg-mint/30 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                  <FaCheckCircle className="text-secondary text-lg" />
                </div>
                <p className="text-gray-700 font-medium pt-1.5">{req}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEE SCHEDULE ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Biaya Pendidikan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Tabel Biaya Pendidikan
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-accent to-warm p-6 text-white">
              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-2xl" />
                <div>
                  <h3 className="text-xl font-bold font-display">Rincian Biaya {ppdbData.currentYear}</h3>
                  <p className="text-white/80 text-sm">Biaya pendidikan yang transparan dan terjangkau</p>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-cream/50">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Item Biaya</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-gray-700">Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  {ppdbData.fees.map((fee, i) => (
                    <tr
                      key={i}
                      className={`border-b border-gray-50 transition-colors hover:bg-cream/50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">{fee.item}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-accent/10 text-accent font-semibold">
                          {fee.amount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== ONLINE REGISTRATION FORM ===== */}
      <section className="py-20 lg:py-28 bg-white" id="daftar">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Formulir Pendaftaran
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Pendaftaran Online
            </h2>
            <div className="section-divider mt-4" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Isi formulir di bawah untuk mendaftarkan buah hati Anda secara online
            </p>
          </motion.div>

          {!showForm ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-cream rounded-3xl p-12 border border-gray-100 max-w-lg mx-auto">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <FaUserGraduate className="text-4xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 font-display mb-3">Siap Mendaftar?</h3>
                <p className="text-gray-500 mb-6">
                  Klik tombol di bawah untuk memulai pendaftaran online putra/putri Anda.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <FaArrowRight /> Mulai Pendaftaran
                </button>
              </div>
            </motion.div>
          ) : formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-mint/30 rounded-3xl p-12 text-center border border-secondary/20 max-w-lg mx-auto"
            >
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle className="text-5xl text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 font-display mb-3">Pendaftaran Berhasil!</h3>
              <p className="text-gray-500 mb-2">
                Terima kasih, data pendaftaran Anda telah kami terima.
              </p>
              <p className="text-gray-400 text-sm">
                Tim kami akan menghubungi Anda melalui WhatsApp/email dalam 1x24 jam.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="bg-cream rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Nama Anak */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaUserGraduate className="inline mr-1.5 text-primary" />
                    Nama Lengkap Anak
                  </label>
                  <input
                    type="text"
                    name="namaAnak"
                    value={formData.namaAnak}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="Nama lengkap anak"
                  />
                </div>

                {/* Tempat Lahir */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaMapMarkerAlt className="inline mr-1.5 text-primary" />
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    name="tempatLahir"
                    value={formData.tempatLahir}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="Kota lahir"
                  />
                </div>

                {/* Tanggal Lahir */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaCalendarAlt className="inline mr-1.5 text-primary" />
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    name="tanggalLahir"
                    value={formData.tanggalLahir}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                  />
                </div>

                {/* Jenis Kelamin */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaVenusMars className="inline mr-1.5 text-primary" />
                    Jenis Kelamin
                  </label>
                  <select
                    name="jenisKelamin"
                    value={formData.jenisKelamin}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm text-gray-700"
                  >
                    <option value="">Pilih jenis kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                {/* Alamat */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaMapMarkerAlt className="inline mr-1.5 text-primary" />
                    Alamat
                  </label>
                  <textarea
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                    placeholder="Alamat lengkap"
                  />
                </div>

                {/* Nama Ayah */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaUserTie className="inline mr-1.5 text-primary" />
                    Nama Ayah
                  </label>
                  <input
                    type="text"
                    name="namaAyah"
                    value={formData.namaAyah}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="Nama lengkap ayah"
                  />
                </div>

                {/* Nama Ibu */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaUser className="inline mr-1.5 text-primary" />
                    Nama Ibu
                  </label>
                  <input
                    type="text"
                    name="namaIbu"
                    value={formData.namaIbu}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="Nama lengkap ibu"
                  />
                </div>

                {/* No HP */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaPhoneAlt className="inline mr-1.5 text-primary" />
                    No. HP / WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="noHp"
                    value={formData.noHp}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="08xxxxxxxxxx"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaEnvelope className="inline mr-1.5 text-primary" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    placeholder="email@example.com"
                  />
                </div>

                {/* Program Pilihan */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaGraduationCap className="inline mr-1.5 text-primary" />
                    Program Pilihan
                  </label>
                  <select
                    name="programPilihan"
                    value={formData.programPilihan}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm text-gray-700"
                  >
                    <option value="">Pilih program</option>
                    <option value="Playgroup">Playgroup (2-3 tahun)</option>
                    <option value="TK A">TK A (4-5 tahun)</option>
                    <option value="TK B">TK B (5-6 tahun)</option>
                  </select>
                </div>
              </div>

              {/* Submit */}
              <div className="mt-8 text-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-10 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base"
                >
                  <FaPaperPlane /> Daftar Sekarang
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </section>

      {/* ===== FILE UPLOAD SECTION ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-warm/10 text-warm text-sm font-medium mb-4">
              Unggah Berkas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Upload Persyaratan
            </h2>
            <div className="section-divider mt-4" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Unggah dokumen persyaratan pendaftaran dalam format PDF/JPG/PNG (maks. 2MB per file)
            </p>
          </motion.div>

          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
            <div className="space-y-5">
              {[
                { label: 'Akte Kelahiran', hint: 'Scan akte kelahiran (PDF/JPG)' },
                { label: 'Kartu Keluarga', hint: 'Scan KK halaman depan (PDF/JPG)' },
                { label: 'Pas Foto 3x4', hint: 'Pas foto anak terbaru background merah (JPG/PNG)' },
                { label: 'KTP Orang Tua', hint: 'Scan KTP ayah & ibu (PDF/JPG)' },
              ].map((file, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex items-center justify-between p-4 rounded-2xl bg-cream border border-gray-100 hover:border-primary/20 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FaFileUpload className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700 text-sm">{file.label}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{file.hint}</p>
                    </div>
                  </div>
                  <label className="cursor-pointer">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:border-primary hover:text-primary transition-all shadow-sm">
                      <FaFileUpload className="text-xs" />
                      Pilih File
                    </span>
                    <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" />
                  </label>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-2xl bg-sky/30 border border-sky/50 text-sm text-gray-600 flex items-start gap-3">
              <FaCheckCircle className="text-primary shrink-0 mt-0.5" />
              <span>Pastikan semua dokumen jelas dan terbaca. File akan diverifikasi oleh tim pendaftaran dalam 1x24 jam setelah upload.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAYMENT METHODS ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Pembayaran
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Metode Pembayaran
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ppdbData.paymentMethods.map((method, i) => {
              const Icon = resolvePaymentIcon(method.icon);
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-cream rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 shadow-md">
                    <Icon className="text-2xl text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 font-display mb-2">{method.name}</h3>
                  <p className="text-gray-500 text-sm font-mono">{method.account}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== REGISTRATION STATUS TRACKING ===== */}
      <section className="py-20 lg:py-28 bg-cream" id="status">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Lacak Status
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Cek Status Pendaftaran
            </h2>
            <div className="section-divider mt-4" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Masukkan NIS (Nomor Induk Siswa) untuk mengecek status pendaftaran Anda
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
          >
            <form onSubmit={handleStatusSearch} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={statusNIS}
                  onChange={(e) => setStatusNIS(e.target.value)}
                  placeholder="Masukkan NIS (contoh: TK-MLT-2025-001)"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 shrink-0"
              >
                Cek Status
              </button>
            </form>

            {statusResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 rounded-2xl bg-mint/30 border border-secondary/20"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center">
                    <FaCheckCircle className="text-3xl text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 font-display text-lg">{statusResult.name}</h4>
                    <p className="text-gray-500 text-sm">NIS: {statusResult.nis}</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 mt-6">
                  <div className="p-3 rounded-xl bg-white border border-secondary/20 text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Status</p>
                    <p className="font-bold text-secondary mt-1">{statusResult.status}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-secondary/20 text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Tanggal Daftar</p>
                    <p className="font-bold text-gray-700 mt-1">{statusResult.date}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-secondary/20 text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Tahun Ajaran</p>
                    <p className="font-bold text-gray-700 mt-1">{ppdbData.currentYear}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mt-4 bg-white/50 rounded-xl p-3 border border-secondary/10">
                  {statusResult.message}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

