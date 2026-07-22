import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaWhatsapp,
  FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaPaperPlane,
  FaCheckCircle,
} from 'react-icons/fa';
import { siteConfig } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' } }),
};

const contactInfo = [
  {
    icon: FaMapMarkerAlt,
    title: 'Alamat',
    content: siteConfig.address,
    subcontent: siteConfig.city,
    gradient: 'from-rose-400 to-pink-500',
    bgLight: 'bg-rose-50',
  },
  {
    icon: FaPhoneAlt,
    title: 'Telepon',
    content: siteConfig.phone,
    gradient: 'from-blue-400 to-cyan-500',
    bgLight: 'bg-blue-50',
  },
  {
    icon: FaEnvelope,
    title: 'Email',
    content: siteConfig.email,
    gradient: 'from-emerald-400 to-green-500',
    bgLight: 'bg-emerald-50',
  },
  {
    icon: FaClock,
    title: 'Jam Operasional',
    content: `Senin - Jumat: ${siteConfig.operatingHours.seninJumat}`,
    subcontent: `Sabtu: ${siteConfig.operatingHours.sabtu}`,
    gradient: 'from-violet-400 to-purple-500',
    bgLight: 'bg-violet-50',
  },
];

const socialLinks = [
  { icon: FaFacebookF, href: siteConfig.socialMedia.facebook, label: 'Facebook', color: 'bg-blue-600 hover:bg-blue-700' },
  { icon: FaInstagram, href: siteConfig.socialMedia.instagram, label: 'Instagram', color: 'bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600' },
  { icon: FaYoutube, href: siteConfig.socialMedia.youtube, label: 'YouTube', color: 'bg-red-600 hover:bg-red-700' },
  { icon: FaTiktok, href: siteConfig.socialMedia.tiktok, label: 'TikTok', color: 'bg-gray-900 hover:bg-gray-800' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      {/* ===== PAGE HEADER ===== */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-secondary-light rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Kontak
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Hubungi Kami
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Kami senang mendengar dari Anda. Hubungi kami untuk informasi lebih lanjut
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT INFO CARDS ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className={`${info.bgLight} rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/60`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center shadow-lg mb-4`}>
                  <info.icon className="text-white" />
                </div>
                <h3 className="text-gray-800 font-bold mb-2">{info.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{info.content}</p>
                {info.subcontent && (
                  <p className="text-gray-500 text-sm mt-1">{info.subcontent}</p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* ===== MAP ===== */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 rounded-2xl overflow-hidden shadow-xl border border-gray-200"
            >
              <iframe
                title="Lokasi TK Melati"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8!2d107.6191!3d-6.9175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTUnMDMuMCJTIDEwN8KwMzcnMDguOCJF!5e0!3m2!1sid!2sid!4v1"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </motion.div>

            {/* ===== CONTACT FORM ===== */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 font-display mb-6">
                Kirim Pesan
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-gray-700 transition-all"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-gray-700 transition-all"
                    placeholder="email@anda.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">Nomor Telepon</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-gray-700 transition-all"
                    placeholder="+62 812 3456 7890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">Pesan</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-gray-700 transition-all resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-medium shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  {submitted ? (
                    <>
                      <FaCheckCircle className="text-lg" />
                      Terkirim!
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-sm" />
                      Kirim Pesan
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* ===== SOCIAL MEDIA ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl font-bold text-gray-800 font-display mb-6">
              Ikuti Kami
            </h3>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-12 h-12 rounded-xl ${social.color} flex items-center justify-center text-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== WHATSAPP FLOATING BUTTON ===== */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}?text=Halo%20TK%20Melati%2C%20saya%20ingin%20bertanya`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </div>
  );
}
