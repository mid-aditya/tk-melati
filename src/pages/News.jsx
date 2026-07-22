import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUser, FaTag, FaTimes, FaImage, FaChevronDown, FaClock } from 'react-icons/fa';
import { newsCategories, newsArticles } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: 'easeOut' } }),
};

export default function News() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filteredArticles = useMemo(() => {
    return newsArticles.filter((article) => {
      const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
      if (!searchQuery.trim()) return matchesCategory;
      const q = searchQuery.toLowerCase();
      return (
        matchesCategory &&
        (article.title.toLowerCase().includes(q) ||
          article.excerpt.toLowerCase().includes(q) ||
          article.content.toLowerCase().includes(q) ||
          article.tags?.some((tag) => tag.toLowerCase().includes(q)))
      );
    });
  }, [activeCategory, searchQuery]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* ===== PAGE HEADER ===== */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Berita
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Berita & Artikel
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Informasi terbaru seputar kegiatan dan perkembangan TK Melati
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FILTERS & SEARCH ===== */}
      <section className="py-10 bg-white sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeCategory === 'all'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'bg-cream text-gray-600 hover:text-primary border border-gray-200'
                }`}
              >
                Semua
              </button>
              {newsCategories.filter(cat => cat.id !== 'all').map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                      : 'bg-cream text-gray-600 hover:text-primary border border-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-cream/50 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="text-sm" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARTICLES ===== */}
      <section className="py-12 lg:py-20 bg-cream min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <FaImage className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">Tidak ada berita ditemukan</p>
              <p className="text-gray-400 text-sm mt-1">Coba ubah kata kunci atau pilih kategori lain</p>
            </motion.div>
          ) : (
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredArticles.map((article, i) => (
                  <motion.article
                    key={article.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100"
                  >
                    {/* Card Header */}
                    <div className="flex flex-col md:flex-row">
                      {/* Image placeholder */}
                      <div className="md:w-56 h-48 md:h-auto bg-gradient-to-br from-primary-light to-secondary-light flex items-center justify-center shrink-0">
                        <FaImage className="text-5xl text-white/40" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-6">
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-3">
                          <span className="inline-flex items-center gap-1">
                            <FaCalendarAlt /> {article.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FaUser /> {article.author}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                            {newsCategories.find((c) => c.id === article.category)?.name || article.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h2
                          className="text-lg font-bold text-gray-800 mb-2 font-display hover:text-primary cursor-pointer transition-colors"
                          onClick={() => toggleExpand(article.id)}
                        >
                          {article.title}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-sm text-gray-500 leading-relaxed">
                          {expandedId === article.id ? article.content : article.excerpt}
                        </p>

                        {/* Tags / Expand button */}
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                          {/* Tags */}
                          {article.tags && article.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {article.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent/10 text-accent text-xs"
                                >
                                  <FaTag className="text-[9px]" />
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Expand toggle */}
                          <button
                            onClick={() => toggleExpand(article.id)}
                            className="flex items-center gap-1.5 text-primary hover:text-primary-dark text-sm font-medium transition-colors ml-auto"
                          >
                            {expandedId === article.id ? 'Tutup' : 'Baca Selengkapnya'}
                            <FaChevronDown
                              className={`text-xs transition-transform duration-300 ${
                                expandedId === article.id ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
