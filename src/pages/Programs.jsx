import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGraduationCap, FaClock, FaUsers, FaBookOpen, FaStar,
  FaCheckCircle, FaChild, FaBrain, FaHeart, FaHands, FaDotCircle,
} from 'react-icons/fa';
import { programs } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

export default function Programs() {
  const [activeActivityTab, setActiveActivityTab] = useState(0);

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
              Program Pendidikan
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Program Belajar
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6 mb-6" />
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              Program pendidikan yang dirancang sesuai dengan tahapan tumbuh kembang anak usia dini
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== PROGRAM OVERVIEW ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Program tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {programs.map((program, i) => (
              <button
                key={program.id}
                onClick={() => setActiveActivityTab(i)}
                className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeActivityTab === i
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:text-primary hover:shadow-md border border-gray-200'
                }`}
              >
                {program.name}
              </button>
            ))}
          </div>

          {/* Active Program Detail */}
          <AnimatedProgramDetail program={programs[activeActivityTab]} index={activeActivityTab} />
        </div>
      </section>

      {/* ===== DAILY ACTIVITY TABLES ===== */}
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
              Kegiatan Harian
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Jadwal Kegiatan Harian
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          {/* Activity tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {programs.map((program, i) => (
              <button
                key={program.id}
                onClick={() => {
                  const section = document.getElementById('jadwal');
                  setActiveActivityTab(i);
                  section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeActivityTab === i
                    ? 'bg-gradient-to-r from-secondary to-primary text-white shadow-lg'
                    : 'bg-cream text-gray-600 hover:text-primary border border-gray-200'
                }`}
              >
                {program.name}
              </button>
            ))}
          </div>

          <AnimatedActivityTable program={programs[activeActivityTab]} index={activeActivityTab} />
        </div>
      </section>

      {/* ===== ALL PROGRAMS COMPACT ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Perbandingan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Program Lengkap
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white text-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
                    <FaGraduationCap className="text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold font-display">{program.name}</h3>
                  <p className="text-white/80 text-sm mt-1">{program.age}</p>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <FaClock className="text-primary" />
                    <span>{program.schedule}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {program.description}
                  </p>

                  {/* Curriculum */}
                  <div className="pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-medium">Kurikulum</p>
                    <p className="text-sm text-gray-700">{program.curriculum}</p>
                  </div>

                  {/* Approach */}
                  <div className="pt-2">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-medium">Pendekatan</p>
                    <p className="text-sm text-gray-700">{program.approach}</p>
                  </div>

                  {/* Goals */}
                  {program.goals && program.goals.length > 0 && (
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 font-medium">Tujuan Pembelajaran</p>
                      <ul className="space-y-1.5">
                        {program.goals.map((goal, gi) => (
                          <li key={gi} className="flex items-start gap-2 text-sm text-gray-600">
                            <FaCheckCircle className="text-secondary mt-0.5 shrink-0 text-xs" />
                            <span>{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Highlights */}
                  {program.highlights && program.highlights.length > 0 && (
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 font-medium">Keunggulan</p>
                      <div className="flex flex-wrap gap-2">
                        {program.highlights.map((h, hi) => (
                          <span key={hi} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                            <FaStar className="text-[10px]" />
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function AnimatedProgramDetail({ program, index }) {
  const goalsIcons = [FaBrain, FaHeart, FaHands, FaChild, FaStar, FaBookOpen];

  return (
    <motion.div
      key={program.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100"
    >
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
              <FaGraduationCap className="text-2xl text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 font-display">{program.name}</h3>
              <p className="text-primary font-medium text-sm">{program.age} &bull; {program.schedule}</p>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{program.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-sky">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-1">Kurikulum</p>
              <p className="text-sm text-gray-800 font-medium">{program.curriculum}</p>
            </div>
            <div className="p-4 rounded-2xl bg-mint">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-1">Pendekatan</p>
              <p className="text-sm text-gray-800 font-medium">{program.approach}</p>
            </div>
          </div>

          {/* Goals */}
          {program.goals && program.goals.length > 0 && (
            <div>
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2 font-display">
                <FaDotCircle className="text-primary" />
                Tujuan Pembelajaran
              </h4>
              <div className="grid gap-3">
                {program.goals.map((goal, gi) => {
                  const Icon = goalsIcons[gi % goalsIcons.length];
                  return (
                    <div key={gi} className="flex items-start gap-3 p-3 rounded-xl bg-cream">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="text-primary text-sm" />
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{goal}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right - Highlights */}
        <div className="lg:pl-8 lg:border-l border-gray-100">
          {program.highlights && program.highlights.length > 0 && (
            <div>
              <h4 className="font-bold text-gray-800 mb-6 text-xl font-display">Keunggulan Program</h4>
              <div className="space-y-4">
                {program.highlights.map((h, hi) => (
                  <div key={hi} className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-accent/5 to-warm/5 border border-accent/10">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-warm flex items-center justify-center shrink-0 shadow-lg">
                      <FaStar className="text-white text-sm" />
                    </div>
                    <p className="text-gray-700 font-medium">{h}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function AnimatedActivityTable({ program, index }) {
  return (
    <motion.div
      key={program.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      id="jadwal"
    >
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
          <div className="flex items-center gap-3">
            <FaClock className="text-2xl" />
            <div>
              <h3 className="text-xl font-bold font-display">Jadwal Harian {program.name}</h3>
              <p className="text-white/80 text-sm">Kegiatan belajar terstruktur dan menyenangkan</p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-cream/50">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Waktu</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Kegiatan</th>
              </tr>
            </thead>
            <tbody>
              {program.dailyActivities.map((activity, ai) => (
                <tr
                  key={ai}
                  className={`border-b border-gray-50 transition-colors hover:bg-cream/50 ${ai % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                >
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary/10 text-primary text-sm font-medium">
                      <FaClock className="text-xs" />
                      {activity.time}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{activity.activity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
