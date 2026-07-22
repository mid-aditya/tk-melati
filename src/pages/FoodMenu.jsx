import { motion } from 'framer-motion';
import {
  FaAppleAlt, FaCarrot, FaBreadSlice, FaCoffee, FaEgg,
  FaFish, FaDrumstickBite, FaTint, FaLeaf, FaCookie,
  FaIceCream, FaCheese, FaCocktail, FaUtensils,
} from 'react-icons/fa';
import { foodMenu } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

const dayColors = {
  Senin: 'from-primary to-primary-light',
  Selasa: 'from-secondary to-secondary-light',
  Rabu: 'from-accent to-accent-light',
  Kamis: 'from-warm to-warm-light',
  Jumat: 'from-primary-dark to-primary',
  Sabtu: 'from-secondary-dark to-secondary',
};

const dayTextColors = {
  Senin: 'text-primary bg-primary/10',
  Selasa: 'text-secondary bg-secondary/10',
  Rabu: 'text-accent bg-accent/10',
  Kamis: 'text-warm bg-warm/10',
  Jumat: 'text-primary-dark bg-primary-dark/10',
  Sabtu: 'text-secondary-dark bg-secondary-dark/10',
};

function getSnackIcon(snack) {
  const lower = (snack || '').toLowerCase();
  if (lower.includes('roti') || lower.includes('kue') || lower.includes('pisang goreng')) return FaBreadSlice;
  if (lower.includes('telur') || lower.includes('egg')) return FaEgg;
  if (lower.includes('ikan')) return FaFish;
  if (lower.includes('ayam') || lower.includes('chicken')) return FaDrumstickBite;
  if (lower.includes('susu') || lower.includes('milk')) return FaTint;
  if (lower.includes('sayur') || lower.includes('vegetable') || lower.includes('kacang')) return FaLeaf;
  if (lower.includes('buah') || lower.includes('fruit') || lower.includes('jeruk') || lower.includes('pisang') || lower.includes('pepaya') || lower.includes('apel')) return FaAppleAlt;
  if (lower.includes('biskuit') || lower.includes('snack') || lower.includes('cracker')) return FaCookie;
  if (lower.includes('jus') || lower.includes('sirup') || lower.includes('minum')) return FaCocktail;
  if (lower.includes('wortel') || lower.includes('carrot')) return FaCarrot;
  if (lower.includes('keju') || lower.includes('cheese')) return FaCheese;
  return FaUtensils;
}

function getFruitIcon(fruit) {
  const lower = (fruit || '').toLowerCase();
  if (lower.includes('pisang') || lower.includes('banana')) return FaCookie;
  if (lower.includes('apel') || lower.includes('apple')) return FaAppleAlt;
  if (lower.includes('jeruk') || lower.includes('orange')) return FaAppleAlt;
  if (lower.includes('pepaya') || lower.includes('papaya')) return FaAppleAlt;
  if (lower.includes('semangka') || lower.includes('watermelon')) return FaAppleAlt;
  if (lower.includes('melon')) return FaAppleAlt;
  if (lower.includes('anggur') || lower.includes('grape')) return FaAppleAlt;
  if (lower.includes('jus') || lower.includes('juice')) return FaCocktail;
  return FaAppleAlt;
}

export default function FoodMenu() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="page-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">Menu Makanan</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
              Menu Makanan Mingguan
            </h1>
            <div className="section-divider mt-3" />
          </motion.div>
        </div>
      </section>

      {/* ===== NUTRITION INFO HEADER ===== */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { icon: FaAppleAlt, label: 'Buah Segar', desc: 'Vitamin & serat alami', color: 'from-red-400 to-red-500' },
              { icon: FaCarrot, label: 'Sayuran', desc: 'Nutrisi & mineral', color: 'from-orange-400 to-orange-500' },
              { icon: FaMilk, label: 'Susu & Protein', desc: 'Tumbuh kembang optimal', color: 'from-blue-400 to-blue-500' },
              { icon: FaLeaf, label: 'Sehat & Higienis', desc: 'Dimasak dengan bersih', color: 'from-green-400 to-green-500' },
            ].map((item, i) => (
              <div key={i} className="text-center p-4 rounded-2xl bg-cream border border-gray-100">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3 shadow-md`}>
                  <item.icon className="text-white text-lg" />
                </div>
                <h3 className="font-bold text-gray-800 text-sm font-display">{item.label}</h3>
                <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== MENU TABLE ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="section-label">
              Jadwal Menu
            </span>
            <h2 className="section-title mt-2">
              Menu Makanan Minggu Ini
            </h2>
            <div className="section-divider mt-3" />
            <p className="text-gray-500 max-w-2xl mx-auto mt-4">
              Menu disusun oleh ahli gizi untuk memastikan kebutuhan nutrisi anak terpenuhi
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
              <div className="flex items-center gap-3">
                <FaUtensils className="text-2xl" />
                <div>
                  <h3 className="text-xl font-bold font-display">Menu Makanan Mingguan</h3>
                  <p className="text-white/80 text-sm">Snack & Buah Segar Setiap Hari</p>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-100 bg-cream/50">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Hari</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Tanggal</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">
                      <FaCookie className="inline mr-1.5 text-accent" />
                      Snack
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">
                      <FaAppleAlt className="inline mr-1.5 text-secondary" />
                      Buah
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {foodMenu.map((menu, i) => {
                    const SnackIcon = getSnackIcon(menu.snack);
                    const FruitIcon = getFruitIcon(menu.fruit);
                    const dayColor = dayColors[menu.day] || 'from-primary to-secondary';
                    const dayText = dayTextColors[menu.day] || 'text-primary bg-primary/10';

                    return (
                      <tr
                        key={i}
                        className={`border-b border-gray-50 transition-colors hover:bg-cream/50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                      >
                        <td className="px-6 py-5">
                          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-gradient-to-r ${dayColor} text-white shadow-md`}>
                            {menu.day}
                          </div>
                        </td>
                        <td className="px-6 py-5 text-gray-600 font-medium">{menu.date}</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                              <SnackIcon className="text-accent text-sm" />
                            </div>
                            <span className="text-gray-700">{menu.snack}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                              <FruitIcon className="text-secondary text-sm" />
                            </div>
                            <span className="text-gray-700">{menu.fruit}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== ADDITIONAL INFO ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="bg-cream rounded-xl p-8 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-warm flex items-center justify-center mb-4 shadow-md">
                <FaLeaf className="text-white text-lg" />
              </div>
              <h3 className="font-bold text-gray-800 font-display text-lg mb-3">Komitmen Gizi</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Setiap menu disusun dengan memperhatikan kandungan gizi seimbang. Kami menggunakan
                bahan-bahan segar dan berkualitas, dimasak dengan higienis, serta disajikan dengan
                menarik agar anak-anak lahap makan.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-cream rounded-xl p-8 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-secondary-light flex items-center justify-center mb-4 shadow-md">
                <FaUtensils className="text-white text-lg" />
              </div>
              <h3 className="font-bold text-gray-800 font-display text-lg mb-3">Informasi Alergi</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Jika anak memiliki alergi makanan atau pantangan tertentu, silakan informasikan
                kepada guru kelas. Kami akan menyesuaikan menu sesuai kebutuhan anak.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
