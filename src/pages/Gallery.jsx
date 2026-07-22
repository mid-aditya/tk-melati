import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaImage, FaCalendarAlt } from 'react-icons/fa';
import { galleryCategories, galleryItems } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.05, ease: 'easeOut' } }),
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [filteredItems, setFilteredItems] = useState(galleryItems);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredItems(galleryItems);
    } else {
      setFilteredItems(galleryItems.filter((item) => item.category === activeCategory));
    }
  }, [activeCategory]);

  const openLightbox = (item) => setSelectedItem(item);
  const closeLightbox = useCallback(() => setSelectedItem(null), []);

  const goNext = useCallback(() => {
    if (!selectedItem) return;
    const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
    if (idx < filteredItems.length - 1) setSelectedItem(filteredItems[idx + 1]);
  }, [selectedItem, filteredItems]);

  const goPrev = useCallback(() => {
    if (!selectedItem) return;
    const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
    if (idx > 0) setSelectedItem(filteredItems[idx - 1]);
  }, [selectedItem, filteredItems]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem, closeLightbox, goNext, goPrev]);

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
              Galeri
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Galeri Kegiatan
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Momen-momen berharga dalam perjalanan belajar di TK Melati
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== GALLERY GRID ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
          >
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20'
                  : 'bg-white text-gray-600 hover:text-primary border border-gray-200 hover:shadow-md'
              }`}
            >
              Semua
            </button>
            {galleryCategories.filter(cat => cat.id !== 'all').map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                              activeCategory === cat.id
                                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20'
                                : 'bg-white text-gray-600 hover:text-primary border border-gray-200 hover:shadow-md'
                            }`}
                          >
                            {cat.name}
                          </button>
                        ))}
          </motion.div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {filteredItems.length === 0 ? (
                <div className="col-span-full text-center py-20">
                  <FaImage className="text-5xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-400">Tidak ada foto dalam kategori ini</p>
                </div>
              ) : (
                filteredItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 shadow-md cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
                    onClick={() => openLightbox(item)}
                  >
                    {/* Image placeholder */}
                    <div className="aspect-[4/3] flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
                      <FaImage className="text-5xl text-gray-300 mb-2" />
                      <span className="text-sm font-medium text-gray-400 text-center px-4 line-clamp-1">{item.title}</span>
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                      <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                      <p className="text-white/70 text-xs mt-1 flex items-center gap-1">
                        <FaCalendarAlt className="text-[10px]" />
                        {item.date}
                      </p>
                    </div>

                    {/* Category badge */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {galleryCategories.find((c) => c.id === item.category)?.name || item.category}
                    </span>
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 lightbox-overlay"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all"
              aria-label="Tutup"
            >
              <FaTimes className="text-xl" />
            </button>

            {/* Nav buttons */}
            {filteredItems.findIndex((i) => i.id === selectedItem.id) > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all"
                aria-label="Sebelumnya"
              >
                <FaChevronLeft className="text-xl" />
              </button>
            )}
            {filteredItems.findIndex((i) => i.id === selectedItem.id) < filteredItems.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all"
                aria-label="Selanjutnya"
              >
                <FaChevronRight className="text-xl" />
              </button>
            )}

            {/* Content */}
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              {/* Image area */}
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 shadow-2xl">
                <div className="aspect-video flex flex-col items-center justify-center">
                  <FaImage className="text-8xl text-gray-400 mb-4" />
                  <p className="text-gray-400 font-medium">{selectedItem.title}</p>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white border border-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold font-display">{selectedItem.title}</h3>
                    <p className="text-white/70 text-sm mt-1">
                      {galleryCategories.find((c) => c.id === selectedItem.category)?.name || selectedItem.category}
                      {' '}&bull;{' '}
                      {selectedItem.date}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-white/50">
                    {filteredItems.findIndex((i) => i.id === selectedItem.id) + 1} / {filteredItems.length}
                  </span>
                </div>
                {selectedItem.description && (
                  <p className="text-white/60 text-sm mt-3 leading-relaxed">{selectedItem.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
