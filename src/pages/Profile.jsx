import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaBookOpen, FaBullseye, FaQuoteLeft, FaUserTie, FaUsers,
  FaChalkboardTeacher, FaPlay, FaPalette, FaChild, FaLeaf,
  FaBookOpen as FaBook, FaRunning, FaMosque, FaHeartbeat,
  FaUtensils, FaParking, FaShieldAlt, FaTree, FaStar,
  FaRegBuilding, FaGraduationCap, FaCalendarAlt,
} from 'react-icons/fa';
import { profileData } from '../data';

const iconMap = {
  FaChalkboardTeacher: FaChalkboardTeacher,
  FaPlay: FaPlay,
  FaPalette: FaPalette,
  FaChild: FaChild,
  FaLeaf: FaLeaf,
  FaBookOpen: FaBook,
  FaRunning: FaRunning,
  FaMosque: FaMosque,
  FaHeartbeat: FaHeartbeat,
  FaUtensils: FaUtensils,
  FaParking: FaParking,
  FaShieldAlt: FaShieldAlt,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

export default function Profile() {
  const { history, vision, missions, principal, organizationStructure, teachers, facilities } = profileData;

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
              Tentang Kami
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display">
              Profil TK Melati
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6" />
            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              {vision}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== HISTORY TIMELINE ===== */}
      <section id="sejarah" className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Perjalanan Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Sejarah TK Melati
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary -translate-x-1/2" />

            {history.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className={`relative flex items-start gap-6 md:gap-0 mb-12 md:mb-16 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-secondary border-4 border-cream -translate-x-1/2 z-10 shadow-md" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-30px)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                      <span className="inline-block px-3 py-1 rounded-lg bg-primary/10 text-primary font-bold text-sm mb-2">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-bold text-gray-800 mb-2 font-display">{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== VISION & MISSION ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-sky to-white rounded-3xl p-8 lg:p-10 shadow-lg border border-primary/10"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-lg">
                <FaBullseye className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 font-display">Visi</h3>
              <p className="text-gray-600 leading-relaxed text-lg italic">
                "{vision}"
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-warm flex items-center justify-center shadow-lg">
                  <FaBookOpen className="text-xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 font-display">Misi</h3>
              </div>
              <ul className="space-y-4">
                {missions.map((mission, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-cream hover:bg-mint transition-colors duration-300"
                  >
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-gray-600 leading-relaxed">{mission}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== PRINCIPAL'S WELCOME ===== */}
      <section id="sambutan" className="py-20 lg:py-28 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Photo placeholder */}
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shrink-0 shadow-2xl">
                <FaUserTie className="text-5xl" />
              </div>
              <div className="flex-1">
                <p className="text-primary font-medium text-sm mb-1">{principal.greeting}</p>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 font-display">
                  Sambutan Kepala Sekolah
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
                <p className="text-gray-600 leading-relaxed mb-6">
                  {principal.message}
                </p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="font-bold text-gray-800">{principal.name}</p>
                  <p className="text-sm text-gray-500">{principal.signature}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== ORGANIZATION STRUCTURE ===== */}
      <section id="struktur" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Struktur Organisasi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Struktur Organisasi Sekolah
            </h2>
            <div className="section-divider mt-4" />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Chart-like layout */}
            <div className="flex flex-col items-center">
              {/* Top - Yayasan */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="text-center mb-6"
              >
                <div className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white shadow-xl">
                  <p className="text-xs text-white/70 uppercase tracking-wider">{organizationStructure[0].position}</p>
                  <p className="font-bold">{organizationStructure[0].name}</p>
                </div>
              </motion.div>

              {/* Connector line */}
              <div className="w-0.5 h-8 bg-primary/30" />

              {/* Kepala Sekolah */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-center mb-6"
              >
                <div className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white shadow-xl">
                  <p className="text-xs text-white/70 uppercase tracking-wider">{organizationStructure[1].position}</p>
                  <p className="font-bold">{organizationStructure[1].name}</p>
                </div>
              </motion.div>

              {/* Connector line with branches */}
              <div className="relative w-0.5 h-8 bg-primary/30" />

              {/* Two branches */}
              <div className="w-full flex justify-center gap-4 mb-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <div className="px-6 py-3 rounded-xl bg-secondary/10 border border-secondary/20 text-center">
                    <p className="text-xs text-gray-500">{organizationStructure[2].position}</p>
                    <p className="font-semibold text-gray-800 text-sm">{organizationStructure[2].name}</p>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <div className="px-6 py-3 rounded-xl bg-warm/10 border border-warm/20 text-center">
                    <p className="text-xs text-gray-500">{organizationStructure[3].position}</p>
                    <p className="font-semibold text-gray-800 text-sm">{organizationStructure[3].name}</p>
                  </div>
                </motion.div>
              </div>

              <div className="w-0.5 h-6 bg-primary/30" />

              {/* Bottom row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {organizationStructure.slice(4).map((member, i) => (
                  <motion.div
                    key={member.position}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    className="px-4 py-3 rounded-xl bg-cream border border-gray-100 text-center hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <p className="text-xs text-gray-500">{member.position}</p>
                    <p className="font-semibold text-gray-800 text-sm">{member.name}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TEACHERS ===== */}
      <section id="guru" className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Tenaga Pendidik
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Guru & Tenaga Pendidik
            </h2>
            <div className="section-divider mt-4" />
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Tenaga pendidik profesional yang berdedikasi tinggi dalam mendampingi tumbuh kembang anak
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachers.map((teacher, i) => (
              <motion.div
                key={teacher.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 text-center"
              >
                {/* Avatar placeholder */}
                <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-primary-light to-secondary-light flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-all">
                  <FaUserTie className="text-4xl text-white" />
                </div>
                <h3 className="font-bold text-gray-800 font-display text-base">{teacher.name}</h3>
                <p className="text-primary text-sm font-medium mt-1">{teacher.position}</p>
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-500 text-left">
                  <div className="flex items-start gap-2">
                    <FaGraduationCap className="mt-0.5 shrink-0 text-primary" />
                    <span>{teacher.education}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaCalendarAlt className="mt-0.5 shrink-0 text-secondary" />
                    <span>Pengalaman: {teacher.experience}</span>
                  </div>
                  {teacher.certification !== '-' && (
                    <div className="flex items-start gap-2">
                      <FaStar className="mt-0.5 shrink-0 text-accent" />
                      <span>{teacher.certification}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FACILITIES ===== */}
      <section id="fasilitas" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Fasilitas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-display">
              Fasilitas Kami
            </h2>
            <div className="section-divider mt-4" />
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Lingkungan belajar yang nyaman, aman, dan mendukung perkembangan anak
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, i) => {
              const Icon = iconMap[facility.icon] || FaLeaf;
              return (
                <motion.div
                  key={facility.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group bg-cream rounded-3xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
                      <Icon className="text-xl text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 font-display">{facility.name}</h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{facility.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
