require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mysql = require('mysql2/promise');

async function seed() {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME, ADMIN_USER, ADMIN_PASS } = process.env;
  const bcrypt = require('bcryptjs');

  // Connect without database first
  const conn = await mysql.createConnection({
    host: DB_HOST || '127.0.0.1',
    port: DB_PORT ? Number(DB_PORT) : 3306,
    user: DB_USER || 'root',
    password: DB_PASS || '',
  });

  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conn.query(`USE \`${DB_NAME}\``);

  // ── Tables ──
  const tables = [
    `CREATE TABLE IF NOT EXISTS admin_users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS news (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      excerpt TEXT,
      content LONGTEXT,
      category VARCHAR(100),
      image VARCHAR(255),
      author VARCHAR(150),
      date DATE,
      tags JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS gallery_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255),
      category VARCHAR(100),
      description TEXT,
      image VARCHAR(255),
      date DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS programs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(150) UNIQUE,
      name VARCHAR(255),
      age_range VARCHAR(100),
      schedule VARCHAR(255),
      description TEXT,
      curriculum TEXT,
      approach TEXT,
      goals JSON,
      highlights JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS teachers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      position VARCHAR(255),
      education VARCHAR(255),
      experience VARCHAR(255),
      certification VARCHAR(255),
      photo VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS testimonials (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      child VARCHAR(255),
      photo VARCHAR(255),
      rating TINYINT,
      text TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS faq_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      category VARCHAR(150),
      question TEXT,
      answer TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS calendar_events (
      id INT AUTO_INCREMENT PRIMARY KEY,
      date DATE,
      event VARCHAR(255),
      type VARCHAR(100),
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS achievements (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255),
      category VARCHAR(100),
      achiever VARCHAR(255),
      year INT,
      description TEXT,
      image VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS downloads (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255),
      description TEXT,
      file_path VARCHAR(255),
      file_size VARCHAR(50),
      file_type VARCHAR(50),
      category VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS ppdb_registrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      child_name VARCHAR(255),
      parent_name VARCHAR(255),
      program VARCHAR(100),
      status VARCHAR(50),
      data JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS contact_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      email VARCHAR(255),
      phone VARCHAR(50),
      message TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS site_config (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      tagline VARCHAR(255),
      description TEXT,
      phone VARCHAR(100),
      whatsapp VARCHAR(100),
      email VARCHAR(150),
      address TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
  ];

  for (const sql of tables) await conn.query(sql);

  // ── Seed: Admin user ──
  const hash = await bcrypt.hash(ADMIN_PASS || 'admin123', 10);
  await conn.query(
    `INSERT IGNORE INTO admin_users (username, password_hash, role) VALUES (?, ?, 'admin')`,
    [ADMIN_USER || 'admin', hash]
  );

  // ── Seed: Site config ──
  await conn.query(`INSERT IGNORE INTO site_config (id, name, tagline, description, phone, whatsapp, email, address) VALUES (1,
    'TK Melati',
    'Membangun Generasi Cerdas, Ceria, dan Berkarakter Sejak Dini',
    'TK Melati adalah lembaga pendidikan anak usia dini yang berkomitmen memberikan pendidikan holistik berbasis nilai-nilai karakter, kreativitas, dan keceriaan dalam lingkungan yang aman dan nyaman.',
    '(021) 1234-5678',
    '+6281234567890',
    'info@tk-melati.sch.id',
    'Jl. Melati Indah No. 123, Kelurahan Mekar Sari, Kota Bandung, Jawa Barat 40123'
  )`);

  // ── Seed: News ──
  const newsData = [
    { title: 'TK Melati Gelar Kegiatan Manasik Haji Cilik 2024', excerpt: 'Sebanyak 60 siswa TK Melati mengikuti kegiatan Manasik Haji Cilik yang digelar di Lapangan Bumi Asri.', content: '', category: 'kegiatan', image: 'https://placehold.co/800x500/4A90D9/FFFFFF?text=Manasik+Haji+2024', author: 'Admin TK Melati', date: '2024-06-15', tags: JSON.stringify(['manasik haji', 'kegiatan', 'keagamaan']) },
    { title: 'Pengumuman PPDB Tahun Ajaran 2025/2026 Telah Dibuka', excerpt: 'Penerimaan Peserta Didik Baru TK Melati tahun ajaran 2025/2026 telah resmi dibuka.', content: '', category: 'pengumuman', image: 'https://placehold.co/800x500/66BB6A/FFFFFF?text=PPDB+2025/2026', author: 'Panitia PPDB', date: '2024-06-10', tags: JSON.stringify(['ppdb', 'pendaftaran', 'pengumuman']) },
    { title: 'Tips Mendampingi Anak Belajar di Rumah dengan Menyenangkan', excerpt: 'Orang tua memiliki peran penting dalam pendidikan anak.', content: '', category: 'parenting', image: 'https://placehold.co/800x500/FFB74D/FFFFFF?text=Parenting+Tips', author: 'Ibu Rina Marlina, S.Pd.', date: '2024-06-05', tags: JSON.stringify(['parenting', 'tips', 'belajar di rumah']) },
    { title: 'Siswa TK Melati Raih Juara Lomba Mewarnai Tingkat Kota', excerpt: 'Prestasi membanggakan diraih oleh Ananda Aisyah yang berhasil meraih Juara 1 Lomba Mewarnai.', content: '', category: 'prestasi', image: 'https://placehold.co/800x500/FF8A65/FFFFFF?text=Juara+Mewarnai', author: 'Admin TK Melati', date: '2024-05-28', tags: JSON.stringify(['prestasi', 'lomba', 'mewarnai']) },
    { title: 'Pentingnya Pendidikan Karakter Sejak Usia Dini', excerpt: 'Pendidikan karakter merupakan fondasi penting dalam pembentukan kepribadian anak.', content: '', category: 'edukasi', image: 'https://placehold.co/800x500/4A90D9/FFFFFF?text=Pendidikan+Karakter', author: 'Ibu Dewi Sartika, S.Pd.', date: '2024-05-20', tags: JSON.stringify(['edukasi', 'karakter', 'anak usia dini']) },
    { title: 'Serunya Outing Class ke Kebun Binatang', excerpt: 'Siswa TK Melati mengikuti kegiatan outing class ke Kebun Binatang Bandung.', content: '', category: 'kegiatan', image: 'https://placehold.co/800x500/66BB6A/FFFFFF?text=Outing+Class', author: 'Admin TK Melati', date: '2024-05-15', tags: JSON.stringify(['outing class', 'kegiatan', 'edukasi']) },
    { title: 'Persiapan Anak Masuk SD: Yang Perlu Orang Tua Ketahui', excerpt: 'Transisi dari TK ke SD adalah momen penting.', content: '', category: 'parenting', image: 'https://placehold.co/800x500/FFB74D/FFFFFF?text=Persiapan+SD', author: 'Ibu Sri Wahyuni, S.Pd., M.Pd.', date: '2024-05-10', tags: JSON.stringify(['parenting', 'school readiness', 'SD']) },
    { title: 'Cooking Class: Belajar Sambil Memasak Kue Tradisional', excerpt: 'Kegiatan cooking class kali ini mengajak anak-anak membuat kue tradisional.', content: '', category: 'kegiatan', image: 'https://placehold.co/800x500/FF8A65/FFFFFF?text=Cooking+Class', author: 'Admin TK Melati', date: '2024-05-05', tags: JSON.stringify(['cooking class', 'kegiatan', 'kue tradisional']) },
    { title: 'Pengumuman Libur Semester Genap 2023/2024', excerpt: 'Libur semester genap tahun ajaran 2023/2024 akan dimulai pada tanggal 24 Juni 2024.', content: '', category: 'pengumuman', image: 'https://placehold.co/800x500/4A90D9/FFFFFF?text=Libur+Semester', author: 'Admin TK Melati', date: '2024-04-28', tags: JSON.stringify(['pengumuman', 'libur', 'semester']) },
  ];
  for (const n of newsData) {
    await conn.query(`INSERT IGNORE INTO news (title, excerpt, content, category, image, author, date, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [n.title, n.excerpt, n.content, n.category, n.image, n.author, n.date, n.tags]);
  }

  // ── Seed: Programs ──
  const programs = [
    { slug: 'kelompok-bermain', name: 'Kelompok Bermain', age_range: '2.5 - 4 Tahun', schedule: 'Senin - Jumat, 07:30 - 10:30 WIB', description: 'Program Kelompok Bermain dirancang untuk membantu anak beradaptasi dengan lingkungan sosial pertama di luar rumah.', curriculum: 'Kurikulum Merdeka PAUD + Pendekatan Bermain Sambil Belajar', approach: 'Pendekatan belajar melalui bermain (Learning through Play)', goals: JSON.stringify(['Mengembangkan kemampuan sosial dan emosional', 'Melatih motorik kasar dan halus', 'Mengenalkan konsep dasar melalui bermain']), highlights: JSON.stringify(['Rasio guru-murid 1:8', 'Pendampingan individual', 'Laporan perkembangan mingguan']) },
    { slug: 'tk-a', name: 'TK A', age_range: '4 - 5 Tahun', schedule: 'Senin - Jumat, 07:30 - 11:30 WIB', description: 'Program TK A dirancang untuk mengembangkan kesiapan akademik dan sosial anak melalui pendekatan tematik yang terintegrasi.', curriculum: 'Kurikulum Merdeka PAUD + Penguatan Karakter + Bilingual', approach: 'Pendekatan tematik terpadu dengan metode proyek', goals: JSON.stringify(['Mengenalkan konsep literasi dan numerasi dasar', 'Mengembangkan kemampuan berpikir kritis', 'Memperkuat karakter dan nilai moral']), highlights: JSON.stringify(['Program bilingual (Indonesia-Inggris)', 'Pengenalan calistung metode fun', 'Kegiatan outing class bulanan']) },
    { slug: 'tk-b', name: 'TK B', age_range: '5 - 6 Tahun', schedule: 'Senin - Jumat, 07:30 - 11:30 WIB', description: 'Program TK B merupakan persiapan optimal menuju Sekolah Dasar.', curriculum: 'Kurikulum Merdeka PAUD + School Readiness Program + Bilingual', approach: 'Pendekatan school readiness dengan metode pembelajaran berbasis proyek', goals: JSON.stringify(['Kesiapan akademik untuk masuk SD', 'Kemampuan literasi dan numerasi yang memadai', 'Kemandirian dan tanggung jawab']), highlights: JSON.stringify(['School Readiness Program intensif', 'Program kepemimpinan anak', 'Kunjungan ke SD mitra']) },
  ];
  for (const p of programs) {
    await conn.query(`INSERT IGNORE INTO programs (slug, name, age_range, schedule, description, curriculum, approach, goals, highlights) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [p.slug, p.name, p.age_range, p.schedule, p.description, p.curriculum, p.approach, p.goals, p.highlights]);
  }

  // ── Seed: Teachers ──
  const teachers = [
    ['Ibu Sri Wahyuni, S.Pd., M.Pd.', 'Kepala Sekolah / Guru Kelas', 'S2 Pendidikan Anak Usia Dini - UPI Bandung', '20 tahun', 'Guru Profesional PAUD', null],
    ['Ibu Dewi Sartika, S.Pd.', 'Wakil Kepala Sekolah / Guru Kelas', 'S1 Pendidikan Guru PAUD - UPI', '15 tahun', 'Guru Profesional PAUD', null],
    ['Ibu Rina Marlina, S.Pd.', 'Guru Kelas TK B', 'S1 Pendidikan Guru PAUD - UNJ', '12 tahun', 'Guru Profesional PAUD', null],
    ['Ibu Fitri Handayani, S.Pd.', 'Guru Kelas TK A', 'S1 Pendidikan Guru PAUD - UPI', '10 tahun', 'Guru Profesional PAUD', null],
    ['Ibu Anita Kusumawati, S.Pd.', 'Guru Kelas Kelompok Bermain', 'S1 Pendidikan Guru PAUD - UNP', '8 tahun', 'Guru Profesional PAUD', null],
  ];
  for (const t of teachers) {
    await conn.query(`INSERT IGNORE INTO teachers (name, position, education, experience, certification, photo) VALUES (?, ?, ?, ?, ?, ?)`, t);
  }

  // ── Seed: Testimonials ──
  const testimonials = [
    ['Ibu Rina Wijaya', 'Alisha (TK B)', null, 5, 'TK Melati benar-benar tempat yang tepat untuk anak saya. Alisha berkembang pesat, tidak hanya secara akademik tapi juga karakter dan kepercayaan dirinya.'],
    ['Bapak Andi Pratama', 'Rafi (TK A)', null, 5, 'Kami sangat bersyukur menemukan TK Melati. Rafi jadi lebih mandiri, percaya diri, dan setiap hari semangat berangkat ke sekolah.'],
    ['Ibu Siti Nurhaliza', 'Dini (Kelompok Bermain)', null, 5, 'Dini yang awalnya pemalu sekarang jadi lebih berani bersosialisasi. Guru-guru di TK Melati sangat sabar dan penuh kasih sayang.'],
    ['Bapak Dwi Susanto', 'Bima (TK B)', null, 5, 'Persiapan Bima masuk SD jadi sangat matang setelah di TK Melati. Calistungnya bagus, mandiri, dan yang terpenting dia menikmati proses belajarnya.'],
    ['Ibu Nurul Aini', 'Cahaya (TK A)', null, 4, 'Cahaya sangat suka kegiatan cooking class dan outing class-nya. Belajar jadi menyenangkan.'],
    ['Bapak Hendra Gunawan', 'Sari (TK B)', null, 5, 'Anak saya sudah 2 tahun di TK Melati, perkembangannya sangat signifikan.'],
  ];
  for (const t of testimonials) {
    await conn.query(`INSERT IGNORE INTO testimonials (name, child, photo, rating, text) VALUES (?, ?, ?, ?, ?)`, t);
  }

  // ── Seed: Calendar events ──
  const calendarEvents = [
    ['2024-07-15', 'Hari Pertama Masuk Sekolah', 'academic', 'Tahun ajaran baru 2024/2025 dimulai'],
    ['2024-08-17', 'Perayaan HUT RI ke-79', 'celebration', 'Upacara dan lomba memperingati Hari Kemerdekaan'],
    ['2024-10-05', 'Kegiatan Outing Class TK A', 'outing', 'Kunjungan edukatif siswa TK A'],
    ['2024-10-12', 'Kegiatan Outing Class TK B', 'outing', 'Kunjungan edukatif siswa TK B'],
    ['2024-12-09', 'Pentas Seni Semester Ganjil', 'performance', 'Pentas seni dan gelar karya siswa'],
    ['2024-12-16', 'Pembagian Rapor Semester Ganjil', 'academic', 'Penerimaan laporan hasil belajar semester ganjil'],
    ['2025-01-06', 'Hari Pertama Masuk Semester Genap', 'academic', 'Awal semester genap tahun ajaran 2024/2025'],
    ['2025-04-21', 'Peringatan Hari Kartini', 'celebration', 'Kegiatan memperingati Hari Kartini'],
    ['2025-06-09', 'Pentas Seni & Wisuda TK B', 'performance', 'Pentas seni akhir tahun dan wisuda siswa TK B'],
    ['2025-06-16', 'Pembagian Rapor Semester Genap', 'academic', 'Penerimaan laporan hasil belajar semester genap'],
  ];
  for (const e of calendarEvents) {
    await conn.query(`INSERT IGNORE INTO calendar_events (date, event, type, description) VALUES (?, ?, ?, ?)`, e);
  }

  // ── Seed: Achievements ──
  const achievements = [
    ['Juara 1 Lomba Mewarnai Tingkat Kota', 'Siswa', 'Ananda Aisyah (TK B)', 2024, 'Meraih juara pertama dalam lomba mewarnai yang diselenggarakan oleh Dinas Pendidikan Kota Bandung.', null],
    ['Akreditasi A', 'Sekolah', 'TK Melati', 2023, 'Meraih akreditasi A dari Badan Akreditasi Nasional PAUD dan PNF.', null],
    ['Juara 2 Lomba Bercerita Tingkat Provinsi', 'Siswa', 'Ananda Rafa (TK B)', 2024, 'Meraih juara kedua dalam lomba bercerita tingkat provinsi Jawa Barat.', null],
    ['Guru Berprestasi Tingkat Kota', 'Guru', 'Ibu Rina Marlina, S.Pd.', 2023, 'Terpilih sebagai Guru PAUD Berprestasi tingkat Kota Bandung.', null],
    ['Juara Harapan 1 Lomba Hafalan Doa', 'Siswa', 'Ananda Dafa (TK A)', 2024, 'Meraih juara harapan 1 lomba hafalan doa sehari-hari tingkat kecamatan.', null],
    ['Sekolah Sehat Tingkat Kecamatan', 'Sekolah', 'TK Melati', 2023, 'Penghargaan sebagai Sekolah Sehat tingkat Kecamatan Mekar Sari.', null],
    ['Juara 3 Lomba Mewarnai Tingkat Nasional', 'Siswa', 'Ananda Rara (TK B)', 2023, 'Meraih juara ketiga dalam lomba mewarnai tingkat nasional secara online.', null],
    ['Inovasi Pembelajaran Digital', 'Guru', 'Bpk. Dodi Hermawan, S.T.', 2024, 'Penghargaan inovasi pembelajaran berbasis digital tingkat kota.', null],
    ['Juara 1 Lomba Adzan', 'Siswa', 'Ananda Zidan (TK B)', 2024, 'Meraih juara pertama lomba adzan dalam rangka Peringatan Isra Mi\'raj.', null],
    ['Pusat PAUD Teladan Tingkat Provinsi', 'Sekolah', 'TK Melati', 2024, 'Ditetapkan sebagai Pusat PAUD Teladan oleh Dinas Pendidikan Provinsi Jawa Barat.', null],
  ];
  for (const a of achievements) {
    await conn.query(`INSERT IGNORE INTO achievements (title, category, achiever, year, description, image) VALUES (?, ?, ?, ?, ?, ?)`, a);
  }

  // ── Seed: Downloads ──
  const downloads = [
    ['Brosur TK Melati 2024', 'Brosur informasi lengkap tentang TK Melati', null, '2.4 MB', 'PDF', 'brosur'],
    ['Formulir Pendaftaran', 'Formulir pendaftaran siswa baru', null, '1.1 MB', 'PDF', 'formulir'],
    ['Kalender Akademik 2024/2025', 'Kalender akademik tahun ajaran 2024/2025', null, '1.8 MB', 'PDF', 'kalender'],
    ['Daftar Perlengkapan Siswa', 'Daftar perlengkapan yang perlu disiapkan untuk siswa', null, '0.5 MB', 'PDF', 'perlengkapan'],
    ['Tata Tertib Sekolah', 'Peraturan dan tata tertib TK Melati', null, '0.9 MB', 'PDF', 'dokumen'],
  ];
  for (const d of downloads) {
    await conn.query(`INSERT IGNORE INTO downloads (title, description, file_path, file_size, file_type, category) VALUES (?, ?, ?, ?, ?, ?)`, d);
  }

  console.log('✓ Database seeded successfully!');
  console.log(`  Admin login: ${ADMIN_USER || 'admin'} / ${ADMIN_PASS || 'admin123'}`);
  await conn.end();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});