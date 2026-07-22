import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaChevronDown, FaGraduationCap, FaHeart, FaStar, FaQuoteLeft,
  FaArrowRight, FaCalendarAlt, FaUser, FaClock, FaImage,
  FaLeaf, FaChalkboardTeacher, FaPlay, FaPalette, FaChild,
} from 'react-icons/fa';
import { heroContent, programs, newsArticles, galleryItems, galleryCategories, testimonials } from '../data';

const iconMap = {
  FaChalkboardTeacher: FaChalkboardTeacher,
  FaPlay: FaPlay,
  FaPalette: FaPalette,
  FaChild: FaChild,
  FaLeaf: FaLeaf,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' } }),
};

const containerStagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    if (testimonials.length === 0) return;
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
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-pulse-soft" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-light rounded-full blur-3xl animate-float" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-light rounded-full blur-3xl opacity-30" />
          </div>
          {/* Overlay pattern dots */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium mb-6"
            >
              <FaLeaf className="text-accent" />
              PAUD Berkualitas & Terpercaya
              <FaLeaf className="text-accent" />
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight font-display max-w-5xl mx-auto">
              {heroContent.headline}
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              {heroContent.subheadline}
            </p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to={heroContent.cta_primary.link}
                className="group px-8 py-4 rounded-2xl bg-white text-primary-dark font-semibold text-base shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              >
                {heroContent.cta_primary.text}
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to={heroContent.cta_secondary.link}
                className="group px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/30 text-white font-medium text-base hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                {heroContent.cta_secondary.text}
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={containerStagger}
            initial="hidden"
            animate="visible"
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto"
          >
            {heroContent.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
              >
                <div className="text-3xl md:text-4xl font-bold text-accent font-display">{stat.number}</div>
                <div className="mt-1 text-sm text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FaChevronDown className="text-white/50 text-lg" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== FEATURED PROGRAMS ===== */}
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
              Program Unggulan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Program Pendidikan Kami
            </h2>
            <div className="section-divider mt-4" />
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Tiga jenjang program yang dirancang sesuai tahap perkembangan anak
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredPrograms.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  <FaGraduationCap className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 font-display">{program.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">
                  {program.age} &bull; {program.schedule}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {program.description}
                </p>
                <Link
                  to={`/program#${program.id}`}
                  className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:text-primary-dark transition-colors"
                >
                  Selengkapnya <FaArrowRight className="text-xs" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS PREVIEW ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
          >
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                Berita & Artikel
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
                Informasi Terbaru
              </h2>
              <div className="section-divider mt-4 md:mx-0" />
            </div>
            <Link
              to="/berita"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary/10 text-primary font-medium text-sm hover:bg-primary/20 transition-all"
            >
              Lihat Semua <FaArrowRight className="text-xs" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestNews.map((article, i) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                {/* Image placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-primary-light to-secondary-light flex items-center justify-center overflow-hidden">
                  <FaImage className="text-6xl text-white/30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700">
                    {article.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1"><FaCalendarAlt /> {article.date}</span>
                    <span className="flex items-center gap-1"><FaUser /> {article.author}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-primary transition-colors font-display">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY PREVIEW ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
          >
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-warm/10 text-warm text-sm font-medium mb-4">
                Galeri Kegiatan
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
                Momen Berharga
              </h2>
              <div className="section-divider mt-4 md:mx-0" />
            </div>
            <Link
              to="/galeri"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-warm/10 text-warm font-medium text-sm hover:bg-warm/20 transition-all"
            >
              Lihat Galeri <FaArrowRight className="text-xs" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {galleryPreviews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`relative group rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 shadow-md cursor-pointer ${
                  i === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <div className="aspect-square flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <FaImage className="text-3xl text-gray-300" />
                    <span className="text-xs font-medium text-gray-400 text-center px-2">{item.title}</span>
                  </div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <p className="text-white text-sm font-medium">{item.title}</p>
                    <p className="text-white/70 text-xs">{item.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Testimoni
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
              Kata Mereka
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4" />
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">
              Apa kata orang tua tentang pengalaman mereka di TK Melati
            </p>
          </motion.div>

          {testimonials.length > 0 && (
            <div className="max-w-3xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10"
                >
                  <FaQuoteLeft className="text-4xl text-accent/50 mb-6" />
                  <p className="text-white/90 text-lg leading-relaxed mb-8 italic">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-warm flex items-center justify-center text-white font-bold text-lg">
                      {testimonials[currentTestimonial].name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{testimonials[currentTestimonial].name}</p>
                      <p className="text-white/60 text-sm">Orang tua dari {testimonials[currentTestimonial].child}</p>
                    </div>
                    <div className="ml-auto flex gap-1">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <FaStar key={i} className="text-accent" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === currentTestimonial
                        ? 'bg-accent w-8'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/30">
              <FaHeart className="text-3xl text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display mb-4">
              Bergabunglah dengan TK Melati
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
              Daftarkan putra-putri Anda sekarang dan jadilah bagian dari keluarga besar TK Melati.
              Kami siap mendampingi mereka tumbuh menjadi generasi cerdas, ceria, dan berkarakter.
            </p>
            <Link
              to="/ppdb"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              Daftar PPDB Online <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
