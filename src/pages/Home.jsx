import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight, FaChevronDown, FaStar, FaQuoteLeft,
  FaCalendarAlt, FaUser, FaLeaf, FaGraduationCap, FaImage,
} from 'react-icons/fa';
import { heroContent, programs, newsArticles, galleryItems, testimonials } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' } }),
};

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    if (!testimonials.length) return;
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredPrograms = programs.slice(0, 3);
  const latestNews = newsArticles.slice(0, 3);
  const galleryPreviews = galleryItems.slice(0, 6);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-b from-gray-50 via-white to-white overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `radial-gradient(circle at 25px 25px, #4A90D9 1px, transparent 0)`, backgroundSize: '50px 50px' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-28 md:pb-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-5">
                <FaLeaf className="text-[10px]" />
                PAUD Berkualitas & Terpercaya
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight"
            >
              {heroContent.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-lg text-gray-500 leading-relaxed max-w-2xl"
            >
              {heroContent.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-3"
            >
              <Link
                to={heroContent.cta_primary.link}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors shadow-sm"
              >
                {heroContent.cta_primary.text}
                <FaArrowRight className="text-xs" />
              </Link>
              <Link
                to={heroContent.cta_secondary.link}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors"
              >
                {heroContent.cta_secondary.text}
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100 rounded-xl overflow-hidden border border-gray-100"
          >
            {heroContent.stats.map((stat) => (
              <div key={stat.label} className="bg-white px-6 py-5">
                <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                <div className="mt-0.5 text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-gray-400 text-[10px] tracking-widest uppercase font-medium">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
            <FaChevronDown className="text-gray-300 text-sm" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== PROGRAMS ===== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label">Program</span>
            <h2 className="section-title mt-2">Program Pendidikan Kami</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              Tiga jenjang program yang dirancang sesuai tahap perkembangan anak
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredPrograms.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="card card-hover p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center mb-4">
                  <FaGraduationCap className="text-primary text-lg" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{program.name}</h3>
                <p className="text-sm text-primary font-medium mb-2">{program.age}</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                  {program.description}
                </p>
                <Link
                  to={`/program#${program.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                >
                  Selengkapnya <FaArrowRight className="text-[10px]" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS ===== */}
      <section className="py-16 md:py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="section-label">Berita</span>
              <h2 className="section-title mt-2">Informasi Terbaru</h2>
            </div>
            <Link
              to="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors shrink-0"
            >
              Lihat Semua <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((article, i) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="card card-hover overflow-hidden"
              >
                <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <FaImage className="text-4xl text-gray-300" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-2.5">
                    <span className="flex items-center gap-1"><FaCalendarAlt /> {article.date}</span>
                    <span className="flex items-center gap-1"><FaUser /> {article.author}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1.5 line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="section-label">Galeri</span>
              <h2 className="section-title mt-2">Momen Berharga</h2>
            </div>
            <Link
              to="/galeri"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors shrink-0"
            >
              Lihat Galeri <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {galleryPreviews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`relative rounded-lg overflow-hidden bg-gray-100 cursor-pointer group ${
                  i === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <FaImage className="text-3xl text-gray-300" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-medium truncate">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 md:py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label">Testimoni</span>
            <h2 className="section-title mt-2">Kata Mereka</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              Apa kata orang tua tentang pengalaman mereka di TK Melati
            </p>
          </div>

          {testimonials.length > 0 && (
            <div className="max-w-3xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="card p-8 text-center"
                >
                  <div className="flex justify-center gap-0.5 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < testimonials[currentTestimonial].rating ? 'text-amber-400 text-sm' : 'text-gray-200 text-sm'} />
                    ))}
                  </div>
                  <FaQuoteLeft className="text-gray-200 text-2xl mb-3 mx-auto" />
                  <p className="text-gray-600 leading-relaxed italic mb-6">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div>
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <span className="text-primary font-bold text-sm">{testimonials[currentTestimonial].name[0]}</span>
                    </div>
                    <p className="font-semibold text-gray-900 text-sm">{testimonials[currentTestimonial].name}</p>
                    <p className="text-xs text-gray-400">Orang tua dari {testimonials[currentTestimonial].child}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === currentTestimonial ? 'bg-primary w-5' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                    aria-label={`Testimoni ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-display">Bergabunglah dengan TK Melati</h2>
          <p className="mt-4 text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
            Daftarkan putra-putri Anda sekarang dan jadilah bagian dari keluarga besar TK Melati.
          </p>
          <Link
            to="/ppdb"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-white text-primary font-semibold text-sm hover:bg-gray-50 transition-colors shadow-sm"
          >
            Daftar PPDB Online <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </section>
    </div>
  );
}
