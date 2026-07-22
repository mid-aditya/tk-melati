import { motion } from 'framer-motion';
import {
  FaSun, FaHands, FaBookOpen, FaMusic, FaPaintBrush,
  FaAppleAlt, FaBed, FaWalking, FaToilet, FaDrum,
  FaFlag, FaStar, FaHeart,
} from 'react-icons/fa';
import { dailyActivitySchedule } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

const iconMap = {
  FaSun: FaSun,
  FaHands: FaHands,
  FaBookOpen: FaBookOpen,
  FaMusic: FaMusic,
  FaPaintBrush: FaPaintBrush,
  FaAppleAlt: FaAppleAlt,
  FaBed: FaBed,
  FaWalking: FaWalking,
  FaToilet: FaToilet,
  FaDrum: FaDrum,
  FaFlag: FaFlag,
  FaStar: FaStar,
  FaHeart: FaHeart,
};

function resolveActivityIcon(iconName) {
  return iconMap[iconName] || FaStar;
}

export default function DailyActivity() {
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
              Aktivitas Harian
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Jadwal Kegiatan Harian
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6 mb-6" />
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Hari yang penuh keceriaan dan pembelajaran dimulai dari pagi hingga siang di TK Melati
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== TIMELINE SECTION ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Daily Routine
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Alur Kegiatan Sehari-hari
            </h2>
            <div className="section-divider mt-4" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Setiap hari di TK Melati dirancang untuk memberikan pengalaman belajar yang
              menyenangkan, terstruktur, dan penuh makna
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent rounded-full" />

            <div className="space-y-8 md:space-y-0">
              {dailyActivitySchedule.map((item, i) => {
                const Icon = resolveActivityIcon(item.icon);
                const isLeft = i % 2 === 0;
                const colorMap = {
                  primary: 'from-primary to-primary-light',
                  secondary: 'from-secondary to-secondary-light',
                  accent: 'from-accent to-accent-light',
                  warm: 'from-warm to-warm-light',
                };
                const gradient = colorMap[item.color] || 'from-primary to-secondary';

                return (
                  <motion.div
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className={`flex flex-col md:flex-row items-center gap-4 md:gap-0 ${i > 0 ? 'md:mt-12' : ''}`}
                  >
                    {/* Content card */}
                    <div className={`w-full md:w-[calc(50%-28px)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'}`}>
                      <div className={`bg-white rounded-2xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 ${!isLeft ? 'md:text-left' : ''}`}>
                        <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-semibold ${
                            item.color === 'primary' ? 'bg-sky text-primary' :
                            item.color === 'secondary' ? 'bg-mint text-secondary' :
                            item.color === 'accent' ? 'bg-amber-50 text-accent' :
                            'bg-orange-50 text-warm'
                          }`}>
                            {item.time}
                          </span>
                        </div>
                        <h3 className={`font-bold text-gray-800 font-display text-lg ${isLeft ? 'md:text-right' : ''}`}>
                          {item.activity}
                        </h3>
                        <p className={`text-gray-500 text-sm mt-1 leading-relaxed ${isLeft ? 'md:text-right' : ''}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Icon badge */}
                    <div className="relative z-10 shrink-0">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg shadow-${item.color}/20`}>
                        <Icon className="text-xl text-white" />
                      </div>
                    </div>

                    <div className="hidden md:block w-[calc(50%-28px)]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SCHEDULE SUMMARY ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Ringkasan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Ringkasan Kegiatan
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Morning */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="bg-gradient-to-br from-sky to-white rounded-3xl p-6 border border-primary/10 shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <FaSun className="text-primary text-xl" />
              </div>
              <h3 className="font-bold text-gray-800 font-display text-lg mb-3">Kegiatan Pagi</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Dimulai dengan penyambutan, bermain bebas, dan kegiatan pembuka yang membangun semangat
                dan kesiapan belajar anak.
              </p>
            </motion.div>

            {/* Core Learning */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-mint to-white rounded-3xl p-6 border border-secondary/10 shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <FaBookOpen className="text-secondary text-xl" />
              </div>
              <h3 className="font-bold text-gray-800 font-display text-lg mb-3">Kegiatan Inti</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Pembelajaran terstruktur mencakup calistung, sains sederhana, seni, dan kegiatan
                yang mengembangkan motorik serta kognitif anak.
              </p>
            </motion.div>

            {/* Closing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-br from-amber-50 to-white rounded-3xl p-6 border border-accent/10 shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <FaStar className="text-accent text-xl" />
              </div>
              <h3 className="font-bold text-gray-800 font-display text-lg mb-3">Kegiatan Akhir</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Diakhiri dengan makan siang, bermain bebas, persiapan pulang, dan doa bersama
                sebelum anak-anak dijemput.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
