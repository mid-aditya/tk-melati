import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPlay, FaExpand, FaTimes, FaCompass,
  FaSchool, FaTree, FaBookOpen, FaMusic, FaPaintBrush,
  FaRunning, FaDumbbell, FaMosque,
} from 'react-icons/fa';
import { virtualTourScenes } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

const iconMap = {
  FaSchool: FaSchool,
  FaTree: FaTree,
  FaBookOpen: FaBookOpen,
  FaMusic: FaMusic,
  FaPaintBrush: FaPaintBrush,
  FaRunning: FaRunning,
  FaDumbbell: FaDumbbell,
  FaMosque: FaMosque,
};

function resolveSceneIcon(iconName) {
  return iconMap[iconName] || FaSchool;
}

export default function VirtualTour() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeScene, setActiveScene] = useState(null);

  const openLightbox = (scene) => {
    setActiveScene(scene);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setTimeout(() => setActiveScene(null), 300);
  };

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-secondary-light rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Virtual Tour
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Jelajahi TK Melati
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6 mb-6" />
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Rasakan suasana lingkungan belajar TK Melati secara virtual. Jelajahi setiap sudut
              sekolah dari mana saja.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== TOUR SCENES GRID ===== */}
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
              Lingkungan Sekolah
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Jelajahi Setiap Sudut Sekolah
            </h2>
            <div className="section-divider mt-4" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Klik salah satu area untuk melihat tampilan lebih detail
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {virtualTourScenes.map((scene, i) => {
              const Icon = resolveSceneIcon(scene.icon);
              return (
                <motion.div
                  key={scene.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  onClick={() => openLightbox(scene)}
                  className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    {scene.image ? (
                      <img
                        src={scene.image}
                        alt={scene.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon className="text-5xl text-primary/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
                        <FaExpand className="text-primary text-xl" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
                      <FaPlay className="inline mr-1.5 text-xs" />
                      Lihat
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-md">
                        <Icon className="text-white text-base" />
                      </div>
                      <h3 className="font-bold text-gray-800 font-display">{scene.name}</h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                      {scene.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-warm flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaCompass className="text-2xl text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-display mb-4">
              Ingin Berkunjung Langsung?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto mb-8">
              Kami dengan senang hati menyambut kunjungan Anda ke TK Melati. Silakan hubungi kami
              untuk menjadwalkan tur langsung.
            </p>
            <a
              href="/kontak"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <FaCompass /> Jadwalkan Kunjungan
            </a>
          </motion.div>
        </div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {lightboxOpen && activeScene && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center lightbox-overlay p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
              >
                <FaTimes />
              </button>

              {/* Image */}
              <div className="h-64 sm:h-80 md:h-96 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                {activeScene.image ? (
                  <img
                    src={activeScene.image}
                    alt={activeScene.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    {(() => {
                      const Icon = resolveSceneIcon(activeScene.icon);
                      return <Icon className="text-8xl text-primary/20" />;
                    })()}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Info */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
                    {(() => {
                      const Icon = resolveSceneIcon(activeScene.icon);
                      return <Icon className="text-xl text-white" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 font-display">
                      {activeScene.name}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {activeScene.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
