import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaChevronDown, FaTag } from 'react-icons/fa';
import { academicCalendar } from '../data';

const typeConfig = {
  academic: { label: 'Akademik', colors: 'bg-blue-100 text-blue-700 border-blue-200' },
  holiday: { label: 'Libur', colors: 'bg-red-100 text-red-700 border-red-200' },
  celebration: { label: 'Perayaan', colors: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  parenting: { label: 'Parenting', colors: 'bg-green-100 text-green-700 border-green-200' },
  outing: { label: 'Outing', colors: 'bg-purple-100 text-purple-700 border-purple-200' },
  activity: { label: 'Aktivitas', colors: 'bg-orange-100 text-orange-700 border-orange-200' },
  performance: { label: 'Pentas', colors: 'bg-pink-100 text-pink-700 border-pink-200' },
  competition: { label: 'Lomba', colors: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
};

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

function parseDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return { year: y, month: m - 1, day: d, monthName: monthNames[m - 1] };
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${d} ${monthNames[parseInt(m) - 1]} ${y}`;
}

export default function Calendar() {
  const [activeMonth, setActiveMonth] = useState('all');

  const grouped = useMemo(() => {
    const map = {};
    academicCalendar.forEach((event) => {
      const { year, month, monthName } = parseDate(event.date);
      const key = `${year}-${String(month + 1).padStart(2, '0')}`;
      if (!map[key]) map[key] = { year, month, monthName, key, events: [] };
      map[key].events.push(event);
    });
    const sorted = Object.values(map).sort((a, b) => a.key.localeCompare(b.key));
    return sorted;
  }, []);

  const filteredMonths = activeMonth === 'all' ? grouped : grouped.filter((m) => m.key === activeMonth);

  const monthColors = [
    'from-sky-400 to-blue-500',
    'from-rose-400 to-pink-500',
    'from-emerald-400 to-green-500',
    'from-violet-400 to-purple-500',
    'from-amber-400 to-orange-500',
    'from-cyan-400 to-teal-500',
    'from-fuchsia-400 to-pink-500',
    'from-lime-400 to-green-500',
    'from-indigo-400 to-blue-500',
    'from-rose-400 to-red-500',
    'from-teal-400 to-cyan-500',
    'from-orange-400 to-amber-500',
  ];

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
              Kalender Akademik
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Kalender Akademik
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Agenda kegiatan dan acara penting TK Melati tahun ajaran 2024/2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CALENDAR CONTENT ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-2 justify-center mb-8"
          >
            {Object.entries(typeConfig).map(([key, cfg]) => (
              <span key={key} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${cfg.colors}`}>
                <FaTag className="text-[10px]" />
                {cfg.label}
              </span>
            ))}
          </motion.div>

          {/* Month Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
          >
            <button
              onClick={() => setActiveMonth('all')}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeMonth === 'all'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20'
                  : 'bg-white text-gray-600 hover:text-primary border border-gray-200 hover:shadow-md'
              }`}
            >
              Semua
            </button>
            {grouped.map((g) => (
              <button
                key={g.key}
                onClick={() => setActiveMonth(g.key)}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeMonth === g.key
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20'
                    : 'bg-white text-gray-600 hover:text-primary border border-gray-200 hover:shadow-md'
                }`}
              >
                {g.monthName}
              </button>
            ))}
          </motion.div>

          {/* Monthly Views */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMonth}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {filteredMonths.length === 0 ? (
                <div className="text-center py-20">
                  <FaCalendarAlt className="text-5xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-400">Tidak ada kegiatan di bulan ini</p>
                </div>
              ) : (
                filteredMonths.map((g, mi) => (
                  <motion.div
                    key={g.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: mi * 0.08 }}
                  >
                    {/* Month Header */}
                    <div className={`rounded-2xl overflow-hidden mb-6 bg-gradient-to-r ${monthColors[g.month % 12]}`}>
                      <div className="px-6 py-4 flex items-center gap-3">
                        <FaCalendarAlt className="text-white/80" />
                        <h2 className="text-xl font-bold text-white font-display">{g.monthName} {g.year}</h2>
                        <span className="ml-auto text-white/70 text-sm">{g.events.length} kegiatan</span>
                      </div>
                    </div>

                    {/* Event Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {g.events.map((event, ei) => (
                        <motion.div
                          key={`${event.date}-${ei}`}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: ei * 0.05 }}
                          className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                        >
                          {/* Date */}
                          <div className="flex items-center gap-2 text-sm text-primary font-medium mb-3">
                            <FaCalendarAlt className="text-xs" />
                            <span>{formatDate(event.date)}</span>
                          </div>

                          {/* Type Badge */}
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border mb-3 ${
                            typeConfig[event.type]?.colors || 'bg-gray-100 text-gray-700 border-gray-200'
                          }`}>
                            {typeConfig[event.type]?.label || event.type}
                          </span>

                          {/* Event Name */}
                          <h3 className="text-gray-800 font-semibold mt-1 mb-2">{event.event}</h3>

                          {/* Description */}
                          {event.description && (
                            <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                          )}
                        </motion.div>
                      ))}
                    </div>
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
