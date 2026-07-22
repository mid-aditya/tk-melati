import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaUserGraduate, FaChalkboardTeacher, FaFileAlt, FaCalendarCheck,
  FaSchool, FaBook, FaNewspaper, FaCamera, FaCalendarAlt, FaTrophy,
  FaQuestionCircle, FaDownload, FaStar, FaUsers, FaShieldAlt, FaCog,
  FaImages, FaUserPlus, FaCheckCircle, FaClock, FaEye
} from 'react-icons/fa';
import { adminMenuItems, siteConfig } from '../../data';

const iconMap = {
  FaImages, FaSchool, FaChalkboardTeacher, FaBook, FaNewspaper,
  FaCamera, FaCalendarAlt, FaTrophy, FaUserGraduate, FaQuestionCircle,
  FaDownload, FaStar, FaUsers, FaShieldAlt, FaCog,
};

const menuItems = adminMenuItems.filter((item) => item.name !== 'Dashboard');

const statCards = [
  { label: 'Total Siswa', value: 186, icon: FaUserGraduate, gradient: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-200' },
  { label: 'Total Guru', value: 10, icon: FaChalkboardTeacher, gradient: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-200' },
  { label: 'Pendaftar Baru', value: 24, icon: FaFileAlt, gradient: 'from-orange-500 to-pink-600', shadow: 'shadow-orange-200' },
  { label: 'Agenda Hari Ini', value: 3, icon: FaCalendarCheck, gradient: 'from-violet-500 to-purple-600', shadow: 'shadow-violet-200' },
];

const recentRegistrations = [
  { no: 1, namaAnak: 'Aisyah Putri', orangTua: 'Budi Santoso', program: 'TK A', status: 'Diterima', tanggal: '22 Jul 2026' },
  { no: 2, namaAnak: 'Muhammad Rizky', orangTua: 'Ahmad Fauzi', program: 'TK B', status: 'Verifikasi', tanggal: '21 Jul 2026' },
  { no: 3, namaAnak: 'Nadia Azzahra', orangTua: 'Dedi Kurniawan', program: 'Kelompok Bermain', status: 'Baru', tanggal: '20 Jul 2026' },
  { no: 4, namaAnak: 'Rafi Ahmad', orangTua: 'Siti Rahmawati', program: 'TK A', status: 'Diterima', tanggal: '19 Jul 2026' },
  { no: 5, namaAnak: 'Dinda Permata', orangTua: 'Agus Wijaya', program: 'TK B', status: 'Diterima', tanggal: '18 Jul 2026' },
  { no: 6, namaAnak: 'Raka Pramudya', orangTua: 'Hendra Gunawan', program: 'TK A', status: 'Baru', tanggal: '17 Jul 2026' },
];

const statusBadge = (status) => {
  const styles = {
    'Diterima': 'bg-emerald-100 text-emerald-700',
    'Verifikasi': 'bg-amber-100 text-amber-700',
    'Baru': 'bg-blue-100 text-blue-700',
  };
  return styles[status] || 'bg-gray-100 text-gray-700';
};

const recentActivities = [
  { time: '10 menit lalu', action: 'Pendaftaran baru masuk', user: 'Aisyah Putri - TK A', icon: FaUserPlus, color: 'text-emerald-500' },
  { time: '1 jam lalu', action: 'Artikel diterbitkan', user: 'Kegiatan Outing Class', icon: FaNewspaper, color: 'text-blue-500' },
  { time: '3 jam lalu', action: 'Galeri diperbarui', user: 'Pentas Seni 2026', icon: FaCamera, color: 'text-purple-500' },
  { time: '5 jam lalu', action: 'Data siswa diperbarui', user: 'Muhammad Rizky', icon: FaUserGraduate, color: 'text-indigo-500' },
  { time: 'Kemarin', action: 'Agenda baru ditambahkan', user: 'Manasik Haji Cilik', icon: FaCalendarAlt, color: 'text-orange-500' },
  { time: 'Kemarin', action: 'PPDB quota diperbarui', user: 'Sisa 16 kursi', icon: FaFileAlt, color: 'text-rose-500' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function AdminDashboard() {
  const today = new Date();
  const dateStr = today.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Selamat Datang, Admin
            </h1>
            <p className="text-gray-500 mt-1 flex items-center gap-2">
              <FaClock className="text-sm text-primary" />
              {dateStr}
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Dashboard {siteConfig.name}</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="relative overflow-hidden rounded-2xl p-5 text-white bg-gradient-to-br shadow-lg"
              style={{ boxShadow: `0 8px 24px -4px rgba(0,0,0,0.12)` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-100`} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/80 text-sm font-medium">{card.label}</span>
                  <Icon className="text-2xl text-white/70" />
                </div>
                <div className="text-3xl font-bold mb-1">{card.value}</div>
                <div className="text-white/70 text-xs flex items-center gap-1">
                  <FaEye className="text-xs" />
                  <span>Lihat detail</span>
                </div>
              </div>
              {/* Decorative circle */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/10" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
            </motion.div>
          );
        })}
      </div>

      {/* Main Content: Recent Registrations + Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Registrations Table */}
        <motion.div variants={itemVariants} className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Pendaftar Terbaru</h2>
              <p className="text-sm text-gray-500">Data pendaftar PPDB hari ini</p>
            </div>
            <button className="text-sm text-primary hover:text-primary-dark font-medium transition-colors">
              Lihat Semua
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left px-5 py-3.5 text-gray-500 font-medium text-xs uppercase tracking-wider">No</th>
                  <th className="text-left px-5 py-3.5 text-gray-500 font-medium text-xs uppercase tracking-wider">Nama Anak</th>
                  <th className="text-left px-5 py-3.5 text-gray-500 font-medium text-xs uppercase tracking-wider">Orang Tua</th>
                  <th className="text-left px-5 py-3.5 text-gray-500 font-medium text-xs uppercase tracking-wider">Program</th>
                  <th className="text-left px-5 py-3.5 text-gray-500 font-medium text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3.5 text-gray-500 font-medium text-xs uppercase tracking-wider">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {recentRegistrations.map((row) => (
                  <tr
                    key={row.no}
                    className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-gray-500">{row.no}</td>
                    <td className="px-5 py-3.5 font-medium text-gray-800">{row.namaAnak}</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.orangTua}</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.program}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge(row.status)}`}>
                        <FaCheckCircle className="text-[10px]" />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">{row.tanggal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Aksi Cepat</h2>
            <p className="text-sm text-gray-500">Kelola konten website</p>
          </div>
          <div className="p-4 grid grid-cols-2 gap-3">
            {menuItems.map((item) => {
              const Icon = iconMap[item.icon];
              if (!Icon) return null;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-gray-50 hover:bg-primary/5 hover:shadow-sm border border-gray-100 hover:border-primary/20 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-gray-500 group-hover:text-primary group-hover:bg-primary/10 transition-all duration-200">
                    <Icon className="text-lg" />
                  </div>
                  <span className="text-xs font-medium text-gray-600 group-hover:text-primary text-center leading-tight transition-colors duration-200">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Aktivitas Terbaru</h2>
          <p className="text-sm text-gray-500">Riwayat aktivitas admin panel</p>
        </div>
        <div className="p-5">
          <div className="space-y-4">
            {recentActivities.map((activity, idx) => {
              const Icon = activity.icon;
              return (
                <div key={idx} className="flex items-start gap-4">
                  <div className="relative flex-shrink-0">
                    <div className={`w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center ${activity.color}`}>
                      <Icon className="text-lg" />
                    </div>
                    {idx < recentActivities.length - 1 && (
                      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-px h-6 bg-gray-200" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{activity.user}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
