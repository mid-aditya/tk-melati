import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaQuoteLeft, FaStar, FaStarHalfAlt, FaRegStar, FaUserCircle,
  FaChevronLeft, FaChevronRight,
} from 'react-icons/fa';
import { testimonials } from '../data';

const cardBgPatterns = [
  'from-rose-50 to-pink-50',
  'from-sky-50 to-blue-50',
  'from-emerald-50 to-teal-50',
  'from-amber-50 to-orange-50',
  'from-violet-50 to-purple-50',
  'from-lime-50 to-green-50',
];

function StarRating({ rating }) {
  const stars = [];
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  for (let i = 0; i < 5; i++) {
    if (i < full) stars.push(<FaStar key={i} className="text-amber-400" />);
    else if (i === full && hasHalf)
      stars.push(<FaStarHalfAlt key={i} className="text-amber-400" />);
    else stars.push(<FaRegStar key={i} className="text-amber-300" />);
  }
  return <div className="flex gap-0.5 text-sm">{stars}</div>;
}

export default function Testimonials() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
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
              Testimoni
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Kata Mereka
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Apa kata orang tua tentang pengalaman mereka di TK Melati
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== TESTIMONIALS GRID ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, i) => {
              const isExpanded = expandedId === item.id;
              const textIsLong = item.text.length > 150;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`bg-gradient-to-br ${cardBgPatterns[i % cardBgPatterns.length]} rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/60 relative`}
                >
                  {/* Decorative quote icon */}
                  <FaQuoteLeft className="absolute top-4 right-4 text-3xl text-gray-200/60" />

                  {/* Star Rating */}
                  <StarRating rating={item.rating} />

                  {/* Testimonial Text */}
                  <div className="mt-4">
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {textIsLong && !isExpanded
                        ? `${item.text.substring(0, 150)}...`
                        : item.text}
                    </p>
                    {textIsLong && (
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="text-primary text-sm font-medium mt-2 hover:underline focus:outline-none"
                      >
                        {isExpanded ? 'Tutup' : 'Baca selengkapnya'}
                      </button>
                    )}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-gray-800 font-semibold text-sm">{item.name}</p>
                      <p className="text-gray-400 text-xs">Orang tua dari {item.child}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom decorative message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-md border border-gray-100">
              <FaQuoteLeft className="text-primary text-sm" />
              <span className="text-gray-600 text-sm">
                Masih ragu? <a href="/contact" className="text-primary font-medium hover:underline">Hubungi kami</a> untuk informasi lebih lanjut
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
