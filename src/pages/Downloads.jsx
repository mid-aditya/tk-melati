import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFilePdf, FaDownload, FaFilter, FaFile } from 'react-icons/fa';
import { downloads, downloadCategories } from '../data';

export default function Downloads() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? downloads
      : downloads.filter((d) => d.category === activeCategory);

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
              Download
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Pusat Download
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Unduh dokumen dan informasi penting TK Melati dengan mudah
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== DOWNLOAD CONTENT ===== */}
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
            {downloadCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20'
                    : 'bg-white text-gray-600 hover:text-primary border border-gray-200 hover:shadow-md'
                }`}
              >
                <FaFilter className="text-xs" />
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
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.length === 0 ? (
                <div className="col-span-full text-center py-20">
                  <FaFile className="text-5xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-400">Tidak ada file dalam kategori ini</p>
                </div>
              ) : (
                filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
                  >
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center shadow-lg mb-4">
                      <FaFilePdf className="text-2xl text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-gray-800 font-bold mb-2 leading-snug">{item.title}</h3>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{item.description}</p>

                    {/* Meta */}
                    <div className="flex items-center gap-3 mb-4">
                      {/* File Type Badge */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 text-red-600 text-xs font-medium border border-red-100">
                        <FaFilePdf className="text-[10px]" />
                        {item.fileType}
                      </span>
                      {/* File Size */}
                      <span className="text-xs text-gray-400 font-medium">{item.fileSize}</span>
                    </div>

                    {/* Download Button */}
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Download dimulai: ${item.title}`);
                      }}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                    >
                      <FaDownload />
                      Download
                    </a>
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
