import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaFilter, FaStar } from 'react-icons/fa';
import { achievements } from '../data';

const categories = [
  { id: 'all', name: 'Semua', gradient: 'from-primary to-secondary' },
  { id: 'Siswa', name: 'Siswa', gradient: 'from-amber-400 to-orange-500' },
  { id: 'Guru', name: 'Guru', gradient: 'from-emerald-400 to-green-500' },
  { id: 'Sekolah', name: 'Sekolah', gradient: 'from-violet-400 to-purple-500' },
];

const categoryBadgeColors = {
  Siswa: 'bg-amber-100 text-amber-700 border-amber-200',
  Guru: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Sekolah: 'bg-violet-100 text-violet-700 border-violet-200',
};

const cardGradients = [
  'from-amber-50 via-orange-50 to-rose-50',
  'from-emerald-50 via-teal-50 to-cyan-50',
  'from-violet-50 via-purple-50 to-fuchsia-50',
  'from-sky-50 via-blue-50 to-indigo-50',
  'from-rose-50 via-pink-50 to-purple-50',
  'from-lime-50 via-green-50 to-emerald-50',
];

export default function Achievements() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? achievements
      : achievements.filter((a) => a.category === activeCategory);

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
              Prestasi
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Prestasi Kami
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Kebanggaan dan pencapaian siswa, guru, dan sekolah TK Melati
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== ACHIEVEMENTS GRID ===== */}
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
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? `bg-gradient-to-r ${cat.gradient} text-white shadow-lg`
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
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.length === 0 ? (
                <div className="col-span-full text-center py-20">
                  <FaTrophy className="text-5xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-400">Belum ada prestasi di kategori ini</p>
                </div>
              ) : (
                filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className={`relative group bg-gradient-to-br ${cardGradients[i % cardGradients.length]} rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/60 overflow-hidden`}
                  >
                    {/* Decorative icon background */}
                    <div className="absolute -top-6 -right-6 text-7xl text-gray-200/50 group-hover:text-gray-300/40 transition-colors duration-500">
                      <FaTrophy />
                    </div>

                    {/* Trophy Icon */}
                    <div className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br shadow-lg ${
                      item.category === 'Siswa'
                        ? 'from-amber-400 to-orange-500'
                        : item.category === 'Guru'
                        ? 'from-emerald-400 to-green-500'
                        : 'from-violet-400 to-purple-500'
                    }`}>
                      <FaTrophy className="text-xl text-white" />
                    </div>

                    {/* Category Badge */}
                    <span className={`relative z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${
                      categoryBadgeColors[item.category] || 'bg-gray-100 text-gray-700 border-gray-200'
                    }`}>
                      <FaStar className="text-[10px]" />
                      {item.category}
                    </span>

                    {/* Title */}
                    <h3 className="relative z-10 text-gray-800 font-bold mt-3 mb-2 leading-snug">
                      {item.title}
                    </h3>

                    {/* Achiever */}
                    <p className="relative z-10 text-primary font-medium text-sm">
                      {item.achiever}
                    </p>

                    {/* Year */}
                    <div className="relative z-10 mt-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white/70 text-xs font-medium text-gray-500">
                        {item.year}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="relative z-10 text-gray-500 text-sm leading-relaxed mt-3 border-t border-white/50 pt-3">
                      {item.description}
                    </p>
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
