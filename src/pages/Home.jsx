import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight, FaStar, FaQuoteLeft, FaUser, FaLeaf,
} from 'react-icons/fa';
import { heroContent } from '../data';
import { useApi } from '../hooks/useApi';
import { getNews, getPrograms, getTestimonials, getGalleryItems } from '../api';


function NewsSkeleton() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="border border-gray-200">
          <div className="h-48 skeleton" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-1/3 skeleton" />
            <div className="h-5 w-full skeleton" />
            <div className="h-4 w-2/3 skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const { data: newsData, loading: newsLoading } = useApi(() => getNews());
  const { data: programsData } = useApi(() => getPrograms());
  const { data: testimonialsData } = useApi(() => getTestimonials());
  const { data: galleryData } = useApi(() => getGalleryItems());

  const news = Array.isArray(newsData) ? newsData : [];
  const programs = Array.isArray(programsData) ? programsData : [];
  const testimonials = Array.isArray(testimonialsData) ? testimonialsData : [];
  const gallery = Array.isArray(galleryData) ? galleryData : [];
  const featuredPrograms = programs.slice(0, 3);
  const latestNews = news.slice(0, 3);
  const galleryPreviews = gallery.slice(0, 6);

  useEffect(() => {
    if (!testimonials.length) return;
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center bg-warm overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: `radial-gradient(circle at 24px 24px, #1B4332 1px, transparent 0)`, backgroundSize: '48px 48px' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-light tracking-widest uppercase mb-6">
                <FaLeaf className="text-xs" />
                PAUD Berkualitas &mdash; Bandung
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl text-gray-900 leading-[1.05] tracking-tight"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
            >
              {heroContent.headline}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-base text-gray-500 leading-relaxed max-w-xl"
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
              >
                {heroContent.cta_primary.text}
                <FaArrowRight className="text-xs" />
              </Link>
              <Link
                to={heroContent.cta_secondary.link}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 text-sm font-medium hover:bg-white transition-colors"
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
            className="mt-16 flex flex-wrap gap-x-8 gap-y-4"
          >
            {heroContent.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-semibold text-gray-900 tracking-tight">{stat.number}</div>
                <div className="text-xs text-gray-500 mt-0.5 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <span className="text-gray-400 text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
        </motion.div>
      </section>

      {/* ===== PROGRAMS ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <span className="section-eyebrow">Program</span>
            <h2 className="section-title mt-2">Program Pendidikan</h2>
            <p className="section-subtitle mt-3">
              Tiga jenjang yang dirancang sesuai tahap perkembangan anak
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredPrograms.map((program, i) => (
              <motion.div
                key={program.id || i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-gray-200 bg-white p-8"
              >
                <div className="text-xs font-semibold text-primary-light uppercase tracking-widest mb-2">
                  {program.age_range}
                </div>
                <h3 className="text-xl mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  {program.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6 line-clamp-3">
                  {program.description}
                </p>
                <Link
                  to={`/program#${program.slug || program.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 hover:text-primary-light transition-colors"
                >
                  Selengkapnya <FaArrowRight className="text-[10px]" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS ===== */}
      <section className="py-20 md:py-28 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="section-eyebrow">Berita</span>
              <h2 className="section-title mt-2">Informasi Terbaru</h2>
            </div>
            <Link
              to="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 hover:text-primary-light transition-colors shrink-0"
            >
              Lihat Semua <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          {newsLoading ? <NewsSkeleton /> : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestNews.map((article, i) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border border-gray-200 bg-white p-6"
                >
                  <div className="text-xs text-gray-400 mb-3">
                    {article.date ? new Date(article.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                  </div>
                  <h3 className="text-base font-medium text-gray-900 mb-2 leading-snug">{article.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <FaUser className="text-[10px]" />
                    <span>{article.author}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="section-eyebrow">Galeri</span>
              <h2 className="section-title mt-2">Momen Berharga</h2>
            </div>
            <Link
              to="/galeri"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 hover:text-primary-light transition-colors shrink-0"
            >
              Lihat Galeri <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1">
            {galleryPreviews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`relative bg-gray-100 overflow-hidden group border border-gray-200 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              >
                {item.image ? (
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                  <div className={`${i === 0 ? 'h-80 md:h-96' : 'aspect-square'} bg-gray-100`} />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 md:py-28 bg-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Testimoni</span>
            <h2 className="section-title mt-2">Kata Mereka</h2>
          </div>

          {testimonials.length > 0 && (
            <div className="max-w-2xl mx-auto text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-center gap-0.5 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < (testimonials[currentTestimonial]?.rating || 5) ? 'text-amber-400 text-sm' : 'text-gray-200 text-sm'} />
                    ))}
                  </div>
                  <FaQuoteLeft className="text-gray-200 text-3xl mb-4 mx-auto" />
                  <p className="text-gray-600 leading-relaxed italic text-lg mb-6">
                    "{testimonials[currentTestimonial]?.text}"
                  </p>
                  <div>
                    <p className="font-medium text-gray-900">{testimonials[currentTestimonial]?.name}</p>
                    <p className="text-sm text-gray-400 mt-0.5">
                      Orang tua dari {testimonials[currentTestimonial]?.child}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === currentTestimonial ? 'bg-gray-900 w-6' : 'bg-gray-300 hover:bg-gray-400'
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
      <section className="py-20 md:py-28 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl text-white leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Bergabunglah dengan TK Melati
          </h2>
          <p className="mt-4 text-white/80 text-base leading-relaxed max-w-xl mx-auto">
            Daftarkan putra-putri Anda dan jadilah bagian dari keluarga besar TK Melati.
          </p>
          <Link
            to="/ppdb"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-white text-primary text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Daftar PPDB Online <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </section>
    </div>
  );
}
