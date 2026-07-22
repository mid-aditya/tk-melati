export const siteConfig = {
  name: "TK Melati",
  tagline: "Membangun Generasi Cerdas, Ceria, dan Berkarakter Sejak Dini",
  description: "TK Melati adalah lembaga pendidikan anak usia dini yang berkomitmen memberikan pendidikan holistik berbasis nilai-nilai karakter, kreativitas, dan keceriaan dalam lingkungan yang aman dan nyaman.",
  phone: "(021) 1234-5678",
  whatsapp: "+6281234567890",
  email: "info@tk-melati.sch.id",
  address: "Jl. Melati Indah No. 123, Kelurahan Mekar Sari",
  city: "Kota Bandung, Jawa Barat 40123",
  mapsUrl: "https://maps.google.com/?q=-6.9175,107.6191",
  socialMedia: {
    facebook: "https://facebook.com/tk.melati",
    instagram: "https://instagram.com/tk.melati",
    youtube: "https://youtube.com/@tk.melati",
    tiktok: "https://tiktok.com/@tk.melati",
  },
  operatingHours: {
    seninJumat: "07:30 - 11:30 WIB",
    sabtu: "07:30 - 10:30 WIB",
  },
};

export const navigation = [
  { name: "Beranda", path: "/" },
  { name: "Profil", path: "/profil" },
  { name: "Program", path: "/program" },
  { name: "Galeri", path: "/galeri" },
  { name: "Berita", path: "/berita" },
  { name: "Kontak", path: "/kontak" },
  { name: "PPDB", path: "/ppdb", highlight: true },
];

export const navDropdowns = {
  profil: [
    { name: "Sejarah & Visi Misi", path: "/profil#sejarah" },
    { name: "Sambutan Kepala Sekolah", path: "/profil#sambutan" },
    { name: "Struktur Organisasi", path: "/profil#struktur" },
    { name: "Guru & Tenaga Pendidik", path: "/profil#guru" },
    { name: "Fasilitas", path: "/profil#fasilitas" },
  ],
  informasi: [
    { name: "Berita & Artikel", path: "/berita" },
    { name: "Kalender Akademik", path: "/kalender" },
    { name: "Prestasi", path: "/prestasi" },
    { name: "FAQ", path: "/faq" },
    { name: "Testimoni", path: "/testimoni" },
  ],
  layanan: [
    { name: "PPDB Online", path: "/ppdb" },
    { name: "Download Center", path: "/download" },
    { name: "Virtual Tour", path: "/virtual-tour" },
    { name: "Daily Activity", path: "/daily-activity" },
    { name: "Menu Makanan", path: "/menu-makanan" },
  ],
};

export const heroContent = {
  headline: "Membangun Generasi Cerdas, Ceria, dan Berkarakter Sejak Dini",
  subheadline: "TK Melati memberikan pendidikan holistik yang menumbuhkan kecintaan belajar, kreativitas, dan nilai-nilai moral dalam lingkungan yang hangat dan menyenangkan.",
  cta_primary: { text: "Daftar Sekarang", link: "/ppdb" },
  cta_secondary: { text: "Jadwalkan Kunjungan", link: "/kontak" },
  stats: [
    { number: "25+", label: "Tahun Pengalaman" },
    { number: "500+", label: "Siswa Berprestasi" },
    { number: "20+", label: "Tenaga Pendidik" },
    { number: "50+", label: "Kegiatan Tahunan" },
  ],
};

export const profileData = {
  history: [
    {
      year: 1998,
      title: "Pendirian TK Melati",
      description: "TK Melati didirikan oleh Yayasan Pendidikan Melati dengan visi mencerdaskan kehidupan bangsa melalui pendidikan anak usia dini yang berkualitas.",
    },
    {
      year: 2003,
      title: "Akreditasi A",
      description: "Meraih akreditasi A dari Departemen Pendidikan Nasional atas kualitas pendidikan dan manajemen sekolah yang unggul.",
    },
    {
      year: 2010,
      title: "Program Unggulan",
      description: "Meluncurkan program bilingual dan pengembangan karakter berbasis kearifan lokal yang menjadi ciri khas TK Melati.",
    },
    {
      year: 2018,
      title: "Digitalisasi Sekolah",
      description: "Mengimplementasikan sistem informasi sekolah digital untuk meningkatkan layanan pendidikan dan komunikasi dengan orang tua.",
    },
    {
      year: 2023,
      title: "Pusat PAUD Teladan",
      description: "Ditetapkan sebagai Pusat PAUD Teladan tingkat provinsi atas inovasi pembelajaran dan prestasi siswa.",
    },
  ],
  vision: "Terwujudnya generasi cerdas, ceria, dan berkarakter mulia yang siap menghadapi tantangan masa depan dengan percaya diri.",
  missions: [
    "Menyelenggarakan pendidikan anak usia dini yang holistik dan menyenangkan",
    "Mengembangkan potensi intelektual, emosional, sosial, dan fisik anak secara optimal",
    "Menanamkan nilai-nilai moral, agama, dan karakter sejak dini",
    "Menciptakan lingkungan belajar yang aman, nyaman, dan mendukung kreativitas",
    "Menjalin kemitraan yang harmonis antara sekolah, orang tua, dan masyarakat",
  ],
  principal: {
    name: "Ibu Sri Wahyuni, S.Pd., M.Pd.",
    photo: null,
    greeting: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    message: "Selamat datang di TK Melati. Kami percaya bahwa setiap anak adalah bintang yang memiliki keunikan dan potensi luar biasa. Tugas kami adalah membantu mereka bersinar dengan memberikan pendidikan yang penuh cinta, stimulasi yang tepat, dan lingkungan yang mendukung. Di TK Melati, kami tidak hanya mengajar anak-anak untuk membaca, menulis, dan berhitung, tetapi juga membentuk karakter, menumbuhkan rasa percaya diri, dan mengembangkan kecintaan belajar sepanjang hayat. Mari bergabung bersama kami dalam perjalanan indah mendampingi buah hati Anda tumbuh dan berkembang.",
    signature: "Kepala TK Melati",
  },
  organizationStructure: [
    { position: "Ketua Yayasan", name: "Dr. H. Ahmad Fauzi, M.Pd." },
    { position: "Kepala Sekolah", name: "Ibu Sri Wahyuni, S.Pd., M.Pd." },
    { position: "Wakil Kepala Sekolah", name: "Ibu Dewi Sartika, S.Pd." },
    { position: "Ketua Komite", name: "Bpk. Andi Suryanto, S.E." },
    { position: "Koordinator Kurikulum", name: "Ibu Rina Marlina, S.Pd." },
    { position: "Koordinator Kesiswaan", name: "Ibu Fitri Handayani, S.Pd." },
    { position: "Koordinator Sarana Prasarana", name: "Bpk. Dodi Hermawan, S.T." },
    { position: "Bendahara", name: "Ibu Lilis Suryani, S.E." },
    { position: "Tata Usaha", name: "Ibu Mega Puspita, A.Md." },
  ],
  teachers: [
    { name: "Ibu Sri Wahyuni, S.Pd., M.Pd.", position: "Kepala Sekolah / Guru Kelas", education: "S2 Pendidikan Anak Usia Dini - UPI Bandung", experience: "20 tahun", certification: "Guru Profesional PAUD", photo: null },
    { name: "Ibu Dewi Sartika, S.Pd.", position: "Wakil Kepala Sekolah / Guru Kelas", education: "S1 Pendidikan Guru PAUD - Universitas Pendidikan Indonesia", experience: "15 tahun", certification: "Guru Profesional PAUD", photo: null },
    { name: "Ibu Rina Marlina, S.Pd.", position: "Guru Kelas TK B", education: "S1 Pendidikan Guru PAUD - Universitas Negeri Jakarta", experience: "12 tahun", certification: "Guru Profesional PAUD", photo: null },
    { name: "Ibu Fitri Handayani, S.Pd.", position: "Guru Kelas TK A", education: "S1 Pendidikan Guru PAUD - Universitas Pendidikan Indonesia", experience: "10 tahun", certification: "Guru Profesional PAUD", photo: null },
    { name: "Ibu Anita Kusumawati, S.Pd.", position: "Guru Kelas Kelompok Bermain", education: "S1 Pendidikan Guru PAUD - Universitas Negeri Padang", experience: "8 tahun", certification: "Guru Profesional PAUD", photo: null },
    { name: "Ibu Nia Kurniawati, S.Pd.", position: "Guru Pendamping", education: "S1 Pendidikan Guru PAUD - Universitas Pendidikan Indonesia", experience: "6 tahun", certification: "Sertifikasi PAUD", photo: null },
    { name: "Ibu Putri Ayuningtyas, S.Pd.", position: "Guru Bahasa Inggris", education: "S1 Pendidikan Bahasa Inggris - Universitas Negeri Jakarta", experience: "7 tahun", certification: "TESOL Certificate", photo: null },
    { name: "Ustadzah Hj. Siti Fatimah, S.Pd.I.", position: "Guru Agama & Al-Qur'an", education: "S1 Pendidikan Agama Islam - UIN Sunan Gunung Djati", experience: "11 tahun", certification: "Sertifikasi Guru PAI", photo: null },
    { name: "Bpk. Dodi Hermawan, S.T.", position: "Guru TIK & Koordinator Sarpras", education: "S1 Teknik Informatika - ITB", experience: "9 tahun", certification: "Sertifikasi TIK Pendidikan", photo: null },
    { name: "Ibu Mega Puspita, A.Md.", position: "Staf Tata Usaha", education: "D3 Administrasi Perkantoran - Politeknik Negeri Bandung", experience: "5 tahun", certification: "-", photo: null },
    { name: "Ibu Yanti Marlina", position: "Tenaga Kebersihan & Keamanan", education: "-", experience: "8 tahun", certification: "-", photo: null },
  ],
  facilities: [
    { name: "Ruang Kelas", icon: "FaChalkboardTeacher", description: "Ruang kelas yang nyaman, colorful, dan dilengkapi dengan AC, TV edukatif, serta alat peraga pembelajaran modern.", image: null },
    { name: "Taman Bermain", icon: "FaPlay", description: "Area bermain outdoor yang luas dengan playground modern, taman pasir, ayunan, perosotan, dan area hijau yang asri.", image: null },
    { name: "Perpustakaan", icon: "FaBookOpen", description: "Perpustakaan mini dengan koleksi buku cerita, buku pelajaran, dan media literasi yang menarik untuk anak.", image: null },
    { name: "Ruang Seni", icon: "FaPalette", description: "Ruang kreativitas untuk kegiatan menggambar, melukis, kerajinan tangan, dan ekspresi seni lainnya.", image: null },
    { name: "Area Olahraga", icon: "FaRunning", description: "Lapangan serbaguna untuk kegiatan olahraga, senam pagi, dan bermain bebas yang aman.", image: null },
    { name: "Mushola", icon: "FaMosque", description: "Mushola yang bersih dan nyaman untuk kegiatan ibadah dan pembelajaran agama.", image: null },
    { name: "Ruang Kesehatan", icon: "FaHeartbeat", description: "UKS dengan perlengkapan P3K dan tenaga kesehatan yang siap memberikan pertolongan pertama.", image: null },
    { name: "Kantin Sehat", icon: "FaUtensils", description: "Kantin yang menyediakan makanan dan minuman sehat, bersih, dan bergizi untuk anak-anak.", image: null },
    { name: "Area Parkir", icon: "FaParking", description: "Area parkir yang luas dan aman untuk mengantar dan menjemput anak.", image: null },
    { name: "Lingkungan Aman", icon: "FaShieldAlt", description: "Sekolah dengan sistem keamanan 24 jam, pagar keliling, CCTV, dan prosedur keamanan yang ketat.", image: null },
  ],
};

export const programs = [
  {
    id: "kelompok-bermain",
    name: "Kelompok Bermain",
    age: "2.5 - 4 Tahun",
    schedule: "Senin - Jumat, 07:30 - 10:30 WIB",
    description: "Program Kelompok Bermain dirancang untuk membantu anak beradaptasi dengan lingkungan sosial pertama di luar rumah. Fokus pada pengembangan sensorik, motorik, dan sosial-emosional melalui bermain yang terarah.",
    curriculum: "Kurikulum Merdeka PAUD + Pendekatan Bermain Sambil Belajar",
    approach: "Pendekatan belajar melalui bermain (Learning through Play) dengan stimulasi sensorik dan motorik yang optimal.",
    goals: [
      "Mengembangkan kemampuan sosial dan emosional",
      "Melatih motorik kasar dan halus",
      "Mengenalkan konsep dasar melalui bermain",
      "Membangun kemandirian dasar",
      "Mengembangkan kemampuan bahasa dan komunikasi",
    ],
    dailyActivities: [
      { time: "07:30 - 08:00", activity: "Penyambutan & Bermain Bebas" },
      { time: "08:00 - 08:30", activity: "Morning Circle & Doa" },
      { time: "08:30 - 09:15", activity: "Kegiatan Inti (Sensorik & Motorik)" },
      { time: "09:15 - 09:30", activity: "Makan Snack Sehat" },
      { time: "09:30 - 10:00", activity: "Bermain Outdoor" },
      { time: "10:00 - 10:15", activity: "Story Time" },
      { time: "10:15 - 10:30", activity: "Kegiatan Penutup & Persiapan Pulang" },
    ],
    highlights: ["Rasio guru-murid 1:8", "Pendampingan individual", "Laporan perkembangan mingguan", "Program adaptasi bertahap"],
  },
  {
    id: "tk-a",
    name: "TK A",
    age: "4 - 5 Tahun",
    schedule: "Senin - Jumat, 07:30 - 11:30 WIB",
    description: "Program TK A dirancang untuk mengembangkan kesiapan akademik dan sosial anak melalui pendekatan tematik yang terintegrasi. Anak mulai dikenalkan dengan konsep calistung dasar secara menyenangkan.",
    curriculum: "Kurikulum Merdeka PAUD + Penguatan Karakter + Bilingual",
    approach: "Pendekatan tematik terpadu dengan metode proyek dan pembelajaran aktif (Active Learning).",
    goals: [
      "Mengenalkan konsep literasi dan numerasi dasar",
      "Mengembangkan kemampuan berpikir kritis",
      "Memperkuat karakter dan nilai moral",
      "Mengembangkan kreativitas dan seni",
      "Membangun percaya diri dan kemandirian",
      "Mengenal budaya dan lingkungan sekitar",
    ],
    dailyActivities: [
      { time: "07:30 - 08:00", activity: "Penyambutan & Bermain Bebas" },
      { time: "08:00 - 08:30", activity: "Morning Circle, Doa & Hafalan" },
      { time: "08:30 - 09:30", activity: "Kegiatan Inti (Tematik)" },
      { time: "09:30 - 09:45", activity: "Makan Snack Sehat" },
      { time: "09:45 - 10:30", activity: "Kegiatan Outdoor / Bermain Peran" },
      { time: "10:30 - 11:00", activity: "Calistung Menyenangkan / Bahasa Inggris" },
      { time: "11:00 - 11:15", activity: "Story Time & Refleksi" },
      { time: "11:15 - 11:30", activity: "Kegiatan Penutup & Doa Pulang" },
    ],
    highlights: ["Program bilingual (Indonesia-Inggris)", "Pengenalan calistung metode fun", "Kegiatan outing class bulanan", "Ekstrakurikuler pilihan"],
  },
  {
    id: "tk-b",
    name: "TK B",
    age: "5 - 6 Tahun",
    schedule: "Senin - Jumat, 07:30 - 11:30 WIB",
    description: "Program TK B merupakan persiapan optimal menuju Sekolah Dasar. Anak dibekali dengan kemampuan akademik, sosial, dan kemandirian yang dibutuhkan untuk transisi yang mulus ke jenjang pendidikan selanjutnya.",
    curriculum: "Kurikulum Merdeka PAUD + School Readiness Program + Bilingual",
    approach: "Pendekatan school readiness dengan metode pembelajaran berbasis proyek dan problem solving.",
    goals: [
      "Kesiapan akademik untuk masuk SD",
      "Kemampuan literasi dan numerasi yang memadai",
      "Kemandirian dan tanggung jawab",
      "Kemampuan sosial dan kerjasama",
      "Kemampuan berpikir kritis dan kreatif",
      "Kematangan emosional dan spiritual",
      "Keterampilan komunikasi aktif",
    ],
    dailyActivities: [
      { time: "07:30 - 08:00", activity: "Penyambutan & Kegiatan Mandiri" },
      { time: "08:00 - 08:45", activity: "Morning Circle, Doa, Hafalan & Kultum" },
      { time: "08:45 - 09:45", activity: "Kegiatan Inti (Proyek & Tematik)" },
      { time: "09:45 - 10:00", activity: "Makan Snack Sehat" },
      { time: "10:00 - 10:45", activity: "Calistung / Bahasa Inggris / Sains Sederhana" },
      { time: "10:45 - 11:15", activity: "Kegiatan Outdoor / Ekstrakurikuler" },
      { time: "11:15 - 11:30", activity: "Refleksi, Story Time & Doa Pulang" },
    ],
    highlights: ["School Readiness Program intensif", "Program kepemimpinan anak", "Kunjungan ke SD mitra", "Portofolio perkembangan lengkap", "Persiapan tes masuk SD"],
  },
];

export const galleryCategories = [
  { id: "all", name: "Semua" },
  { id: "hari-kartini", name: "Hari Kartini" },
  { id: "manasik-haji", name: "Manasik Haji" },
  { id: "cooking-class", name: "Cooking Class" },
  { id: "outing-class", name: "Outing Class" },
  { id: "pentas-seni", name: "Pentas Seni" },
  { id: "field-trip", name: "Field Trip" },
  { id: "wisuda", name: "Wisuda" },
  { id: "lomba", name: "Lomba" },
  { id: "aktivitas-harian", name: "Aktivitas Harian" },
];

export const galleryItems = Array.from({ length: 24 }, (_, i) => {
  const cats = ["hari-kartini", "manasik-haji", "cooking-class", "outing-class", "pentas-seni", "field-trip", "wisuda", "lomba", "aktivitas-harian"];
  const cat = cats[i % cats.length];
  const catNames = { "hari-kartini": "Hari Kartini", "manasik-haji": "Manasik Haji", "cooking-class": "Cooking Class", "outing-class": "Outing Class", "pentas-seni": "Pentas Seni", "field-trip": "Field Trip", "wisuda": "Wisuda", "lomba": "Lomba", "aktivitas-harian": "Aktivitas Harian" };
  return {
    id: i + 1,
    title: `${catNames[cat]} ${Math.floor(i / cats.length) + 1}`,
    category: cat,
    description: `Dokumentasi kegiatan ${catNames[cat].toLowerCase()} TK Melati`,
    image: `https://placehold.co/800x600/4A90D9/FFFFFF?text=${catNames[cat].replace(/ /g, '+')}+${Math.floor(i / cats.length) + 1}`,
    date: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  };
});

export const newsCategories = [
  { id: "all", name: "Semua Berita" },
  { id: "kegiatan", name: "Kegiatan Sekolah" },
  { id: "pengumuman", name: "Pengumuman" },
  { id: "prestasi", name: "Prestasi" },
  { id: "parenting", name: "Tips Parenting" },
  { id: "edukasi", name: "Edukasi" },
];

export const newsArticles = [
  {
    id: 1,
    title: "TK Melati Gelar Kegiatan Manasik Haji Cilik 2024",
    excerpt: "Sebanyak 60 siswa TK Melati mengikuti kegiatan Manasik Haji Cilik yang digelar di Lapangan Bumi Asri. Kegiatan ini bertujuan mengenalkan rukun Islam kelima sejak dini.",
    content: "",
    category: "kegiatan",
    image: `https://placehold.co/800x500/4A90D9/FFFFFF?text=Manasik+Haji+2024`,
    author: "Admin TK Melati",
    date: "2024-06-15",
    tags: ["manasik haji", "kegiatan", "keagamaan"],
  },
  {
    id: 2,
    title: "Pengumuman PPDB Tahun Ajaran 2025/2026 Telah Dibuka",
    excerpt: "Penerimaan Peserta Didik Baru TK Melati tahun ajaran 2025/2026 telah resmi dibuka. Kuota terbatas, segera daftarkan buah hati Anda.",
    content: "",
    category: "pengumuman",
    image: `https://placehold.co/800x500/66BB6A/FFFFFF?text=PPDB+2025%2F2026`,
    author: "Panitia PPDB",
    date: "2024-06-10",
    tags: ["ppdb", "pendaftaran", "pengumuman"],
  },
  {
    id: 3,
    title: "Tips Mendampingi Anak Belajar di Rumah dengan Menyenangkan",
    excerpt: "Orang tua memiliki peran penting dalam pendidikan anak. Berikut tips mendampingi anak belajar di rumah agar tetap menyenangkan dan efektif.",
    content: "",
    category: "parenting",
    image: `https://placehold.co/800x500/FFB74D/FFFFFF?text=Parenting+Tips`,
    author: "Ibu Rina Marlina, S.Pd.",
    date: "2024-06-05",
    tags: ["parenting", "tips", "belajar di rumah"],
  },
  {
    id: 4,
    title: "Siswa TK Melati Raih Juara Lomba Mewarnai Tingkat Kota",
    excerpt: "Prestasi membanggakan diraih oleh Ananda Aisyah yang berhasil meraih Juara 1 Lomba Mewarnai tingkat Kota Bandung.",
    content: "",
    category: "prestasi",
    image: `https://placehold.co/800x500/FF8A65/FFFFFF?text=Juara+Mewarnai`,
    author: "Admin TK Melati",
    date: "2024-05-28",
    tags: ["prestasi", "lomba", "mewarnai"],
  },
  {
    id: 5,
    title: "Pentingnya Pendidikan Karakter Sejak Usia Dini",
    excerpt: "Pendidikan karakter merupakan fondasi penting dalam pembentukan kepribadian anak. Simak mengapa hal ini harus ditanamkan sejak dini.",
    content: "",
    category: "edukasi",
    image: `https://placehold.co/800x500/4A90D9/FFFFFF?text=Pendidikan+Karakter`,
    author: "Ibu Dewi Sartika, S.Pd.",
    date: "2024-05-20",
    tags: ["edukasi", "karakter", "anak usia dini"],
  },
  {
    id: 6,
    title: "Serunya Outing Class ke Kebun Binatang",
    excerpt: "Siswa TK Melati mengikuti kegiatan outing class ke Kebun Binatang Bandung. Anak-anak belajar mengenal berbagai jenis hewan secara langsung.",
    content: "",
    category: "kegiatan",
    image: `https://placehold.co/800x500/66BB6A/FFFFFF?text=Outing+Class`,
    author: "Admin TK Melati",
    date: "2024-05-15",
    tags: ["outing class", "kegiatan", "edukasi"],
  },
  {
    id: 7,
    title: "Persiapan Anak Masuk SD: Yang Perlu Orang Tua Ketahui",
    excerpt: "Transisi dari TK ke SD adalah momen penting. Berikut panduan bagi orang tua dalam mempersiapkan anak memasuki jenjang SD.",
    content: "",
    category: "parenting",
    image: `https://placehold.co/800x500/FFB74D/FFFFFF?text=Persiapan+SD`,
    author: "Ibu Sri Wahyuni, S.Pd., M.Pd.",
    date: "2024-05-10",
    tags: ["parenting", "school readiness", "SD"],
  },
  {
    id: 8,
    title: "Cooking Class: Belajar Sambil Memasak Kue Tradisional",
    excerpt: "Kegiatan cooking class kali ini mengajak anak-anak membuat kue tradisional putri mandi. Seru dan penuh pembelajaran!",
    content: "",
    category: "kegiatan",
    image: `https://placehold.co/800x500/FF8A65/FFFFFF?text=Cooking+Class`,
    author: "Admin TK Melati",
    date: "2024-05-05",
    tags: ["cooking class", "kegiatan", "kue tradisional"],
  },
  {
    id: 9,
    title: "Pengumuman Libur Semester Genap 2023/2024",
    excerpt: "Libur semester genap tahun ajaran 2023/2024 akan dimulai pada tanggal 24 Juni 2024. Berikut rincian jadwal libur dan masuk kembali.",
    content: "",
    category: "pengumuman",
    image: `https://placehold.co/800x500/4A90D9/FFFFFF?text=Libur+Semester`,
    author: "Admin TK Melati",
    date: "2024-04-28",
    tags: ["pengumuman", "libur", "semester"],
  },
];

export const academicCalendar = [
  { date: "2024-07-15", event: "Hari Pertama Masuk Sekolah", type: "academic", description: "Tahun ajaran baru 2024/2025 dimulai" },
  { date: "2024-07-17", event: "Masa Pengenalan Lingkungan Sekolah (MPLS)", type: "academic", description: "Kegiatan pengenalan sekolah untuk siswa baru" },
  { date: "2024-08-17", event: "Perayaan HUT RI ke-79", type: "celebration", description: "Upacara dan lomba memperingati Hari Kemerdekaan" },
  { date: "2024-09-16", event: "Parenting Session: Peran Orang Tua dalam Pendidikan Anak", type: "parenting", description: "Seminar parenting untuk orang tua siswa" },
  { date: "2024-10-05", event: "Kegiatan Outing Class TK A", type: "outing", description: "Kunjungan edukatif siswa TK A" },
  { date: "2024-10-12", event: "Kegiatan Outing Class TK B", type: "outing", description: "Kunjungan edukatif siswa TK B" },
  { date: "2024-10-28", event: "Classroom Cooking Day", type: "activity", description: "Kegiatan memasak bersama di kelas" },
  { date: "2024-11-10", event: "Peringatan Hari Pahlawan", type: "celebration", description: "Upacara dan kegiatan memperingati Hari Pahlawan" },
  { date: "2024-11-25", event: "Peringatan Hari Guru", type: "celebration", description: "Perayaan Hari Guru Nasional" },
  { date: "2024-12-09", event: "Pentas Seni Semester Ganjil", type: "performance", description: "Pentas seni dan gelar karya siswa" },
  { date: "2024-12-16", event: "Pembagian Rapor Semester Ganjil", type: "academic", description: "Penerimaan laporan hasil belajar semester ganjil" },
  { date: "2024-12-23", event: "Libur Semester Ganjil", type: "holiday", description: "Libur semester ganjil tahun ajaran 2024/2025" },
  { date: "2025-01-06", event: "Hari Pertama Masuk Semester Genap", type: "academic", description: "Awal semester genap tahun ajaran 2024/2025" },
  { date: "2025-01-25", event: "Kegiatan Manasik Haji Cilik", type: "activity", description: "Praktek manasik haji untuk siswa" },
  { date: "2025-02-15", event: "Lomba Peringatan Isra Mi'raj", type: "competition", description: "Lomba mewarnai, hafalan doa, dan adzan" },
  { date: "2025-03-10", event: "Kegiatan Parenting: Mendampingi Belajar di Rumah", type: "parenting", description: "Seminar parenting untuk orang tua" },
  { date: "2025-03-24", event: "Class Project: Science Day", type: "activity", description: "Pameran sains sederhana karya siswa" },
  { date: "2025-04-21", event: "Peringatan Hari Kartini", type: "celebration", description: "Kegiatan memperingati Hari Kartini" },
  { date: "2025-05-01", event: "Libur Hari Buruh", type: "holiday", description: "Libur nasional Hari Buruh" },
  { date: "2025-05-12", event: "Field Trip TK B", type: "outing", description: "Field trip siswa TK B" },
  { date: "2025-05-19", event: "Field Trip TK A", type: "outing", description: "Field trip siswa TK A" },
  { date: "2025-06-02", event: "Pekan Lomba Antar Kelas", type: "competition", description: "Lomba mewarnai, bercerita, dan hafalan doa" },
  { date: "2025-06-09", event: "Pentas Seni & Wisuda TK B", type: "performance", description: "Pentas seni akhir tahun dan wisuda siswa TK B" },
  { date: "2025-06-16", event: "Pembagian Rapor Semester Genap", type: "academic", description: "Penerimaan laporan hasil belajar semester genap" },
  { date: "2025-06-23", event: "Libur Akhir Tahun Ajaran", type: "holiday", description: "Libur akhir tahun ajaran 2024/2025" },
];

export const achievements = [
  { id: 1, title: "Juara 1 Lomba Mewarnai Tingkat Kota", category: "Siswa", achiever: "Ananda Aisyah (TK B)", year: 2024, description: "Meraih juara pertama dalam lomba mewarnai yang diselenggarakan oleh Dinas Pendidikan Kota Bandung.", image: null },
  { id: 2, title: "Akreditasi A", category: "Sekolah", achiever: "TK Melati", year: 2023, description: "Meraih akreditasi A dari Badan Akreditasi Nasional PAUD dan PNF.", image: null },
  { id: 3, title: "Juara 2 Lomba Bercerita Tingkat Provinsi", category: "Siswa", achiever: "Ananda Rafa (TK B)", year: 2024, description: "Meraih juara kedua dalam lomba bercerita tingkat provinsi Jawa Barat.", image: null },
  { id: 4, title: "Guru Berprestasi Tingkat Kota", category: "Guru", achiever: "Ibu Rina Marlina, S.Pd.", year: 2023, description: "Terpilih sebagai Guru PAUD Berprestasi tingkat Kota Bandung.", image: null },
  { id: 5, title: "Juara Harapan 1 Lomba Hafalan Doa", category: "Siswa", achiever: "Ananda Dafa (TK A)", year: 2024, description: "Meraih juara harapan 1 lomba hafalan doa sehari-hari tingkat kecamatan.", image: null },
  { id: 6, title: "Sekolah Sehat Tingkat Kecamatan", category: "Sekolah", achiever: "TK Melati", year: 2023, description: "Penghargaan sebagai Sekolah Sehat tingkat Kecamatan Mekar Sari.", image: null },
  { id: 7, title: "Juara 3 Lomba Mewarnai Tingkat Nasional", category: "Siswa", achiever: "Ananda Rara (TK B)", year: 2023, description: "Meraih juara ketiga dalam lomba mewarnai tingkat nasional secara online.", image: null },
  { id: 8, title: "Inovasi Pembelajaran Digital", category: "Guru", achiever: "Bpk. Dodi Hermawan, S.T.", year: 2024, description: "Penghargaan inovasi pembelajaran berbasis digital tingkat kota.", image: null },
  { id: 9, title: "Juara 1 Lomba Adzan", category: "Siswa", achiever: "Ananda Zidan (TK B)", year: 2024, description: "Meraih juara pertama lomba adzan dalam rangka Peringatan Isra Mi'raj.", image: null },
  { id: 10, title: "Pusat PAUD Teladan Tingkat Provinsi", category: "Sekolah", achiever: "TK Melati", year: 2024, description: "Ditetapkan sebagai Pusat PAUD Teladan oleh Dinas Pendidikan Provinsi Jawa Barat.", image: null },
];

export const ppdbData = {
  currentYear: "2025/2026",
  registrationPeriod: "1 Juni - 31 Agustus 2024",
  quota: 60,
  registered: 42,
  steps: [
    { number: 1, title: "Registrasi Online", description: "Isi formulir pendaftaran online dengan data lengkap calon siswa dan orang tua." },
    { number: 2, title: "Unggah Dokumen", description: "Upload dokumen persyaratan seperti akta kelahiran, KK, foto, dan dokumen lainnya." },
    { number: 3, title: "Verifikasi Data", description: "Tim PPDB akan memverifikasi kelengkapan data dan dokumen yang diunggah." },
    { number: 4, title: "Pembayaran", description: "Lakukan pembayaran biaya pendaftaran melalui metode pembayaran yang tersedia." },
    { number: 5, title: "Konfirmasi", description: "Konfirmasi pembayaran dengan mengunggah bukti transfer melalui sistem." },
    { number: 6, title: "Pengumuman", description: "Hasil seleksi akan diumumkan melalui website dan WhatsApp orang tua." },
    { number: 7, title: "Daftar Ulang", description: "Lakukan daftar ulang dengan melengkapi administrasi dan pembayaran lanjutan." },
  ],
  requirements: [
    "Fotokopi Akta Kelahiran (2 lembar)",
    "Fotokopi Kartu Keluarga (2 lembar)",
    "Pas foto anak ukuran 3x4 (4 lembar)",
    "Fotokopi KTP Orang Tua (2 lembar)",
    "Surat Keterangan Sehat dari dokter",
    "Surat Imunisasi Lengkap",
    "Formulir pendaftaran yang sudah diisi",
    "Materai 10.000 (1 lembar)",
  ],
  fees: [
    { item: "Biaya Pendaftaran", amount: "Rp 350.000" },
    { item: "SPP Bulanan", amount: "Rp 450.000" },
    { item: "Biaya Seragam & Perlengkapan", amount: "Rp 1.200.000" },
    { item: "Biaya Kegiatan & Outing", amount: "Rp 600.000/tahun" },
    { item: "Biaya Pengembangan Sekolah", amount: "Rp 500.000/tahun" },
  ],
  paymentMethods: [
    { name: "Transfer Bank BCA", account: "1234567890 a.n. Yayasan Pendidikan Melati", icon: "FaUniversity" },
    { name: "Transfer Bank Mandiri", account: "9876543210 a.n. Yayasan Pendidikan Melati", icon: "FaUniversity" },
    { name: "Transfer Bank BRI", account: "5556667770 a.n. Yayasan Pendidikan Melati", icon: "FaUniversity" },
    { name: "OVO / GoPay / Dana", account: "081234567890 a.n. Yayasan Pendidikan Melati", icon: "FaMobileAlt" },
    { name: "Pembayaran Langsung", account: "Datang ke kantor sekolah, Jl. Melati Indah No. 123, Bandung", icon: "FaBuilding" },
  ],
};

export const faqData = [
  {
    category: "Pendaftaran",
    items: [
      { q: "Bagaimana cara mendaftarkan anak di TK Melati?", a: "Pendaftaran dapat dilakukan secara online melalui website kami di halaman PPDB. Anda juga bisa datang langsung ke sekolah untuk mendapatkan informasi lebih lengkap." },
      { q: "Apa saja persyaratan pendaftaran?", a: "Persyaratan meliputi: fotokopi Akta Kelahiran, Kartu Keluarga, KTP Orang Tua, pas foto anak, surat keterangan sehat, dan surat imunisasi. Detail lengkap ada di halaman PPDB." },
      { q: "Berapa biaya pendaftaran di TK Melati?", a: "Biaya pendaftaran sebesar Rp 350.000. Untuk rincian biaya lainnya seperti SPP dan perlengkapan dapat dilihat di halaman PPDB bagian biaya." },
    ],
  },
  {
    category: "Program Pendidikan",
    items: [
      { q: "Apa saja program yang tersedia di TK Melati?", a: "TK Melati memiliki tiga program: Kelompok Bermain (2.5-4 tahun), TK A (4-5 tahun), dan TK B (5-6 tahun)." },
      { q: "Kurikulum apa yang digunakan?", a: "Kami menggunakan Kurikulum Merdeka PAUD yang dipadukan dengan pendekatan bilingual dan penguatan karakter." },
      { q: "Apakah ada program bilingual di TK Melati?", a: "Ya, kami memiliki program bilingual dengan pengenalan bahasa Inggris yang terintegrasi dalam kegiatan sehari-hari." },
    ],
  },
  {
    category: "Fasilitas & Keamanan",
    items: [
      { q: "Apa saja fasilitas yang tersedia?", a: "Fasilitas kami meliputi ruang kelas ber-AC, taman bermain, perpustakaan, ruang seni, area olahraga, mushola, ruang kesehatan, dan kantin sehat." },
      { q: "Bagaimana keamanan sekolah?", a: "Sekolah dilengkapi sistem keamanan 24 jam, pagar keliling, CCTV di area strategis, serta prosedur keamanan yang ketat untuk mengantar dan menjemput anak." },
      { q: "Apakah ada UKS di sekolah?", a: "Ya, kami memiliki ruang UKS dengan perlengkapan P3K dan bekerja sama dengan puskesmas terdekat." },
    ],
  },
  {
    category: "Biaya & Pembayaran",
    items: [
      { q: "Berapa SPP bulanan TK Melati?", a: "SPP bulanan untuk TK Melati adalah Rp 450.000, sudah termasuk biaya kegiatan belajar dan snack sehat harian." },
      { q: "Apa saja metode pembayaran yang tersedia?", a: "Pembayaran dapat dilakukan melalui transfer bank (BCA, Mandiri, BRI), e-wallet (OVO, GoPay, Dana), atau datang langsung ke sekolah." },
      { q: "Apakah ada program beasiswa?", a: "Saat ini kami memiliki program keringanan biaya bagi siswa dari keluarga kurang mampu. Silakan hubungi admin untuk informasi lebih lanjut." },
    ],
  },
  {
    category: "Kegiatan & Ekstrakurikuler",
    items: [
      { q: "Apa saja kegiatan ekstrakurikuler yang tersedia?", a: "Ekstrakurikuler meliputi: tari, menggambar, mewarnai, hafalan doa, taekwondo, dan senam ceria." },
      { q: "Apakah ada kegiatan outing class?", a: "Ya, kami mengadakan outing class setiap bulan ke tempat-tempat edukatif seperti kebun binatang, museum, peternakan, dan taman belajar." },
      { q: "Bagaimana dengan kegiatan keagamaan?", a: "Kami memiliki kegiatan keagamaan rutin seperti hafalan doa, shalat dhuha berjamaah, manasik haji, dan peringatan hari besar agama." },
    ],
  },
  {
    category: "Lainnya",
    items: [
      { q: "Berapa jumlah siswa per kelas?", a: "Setiap kelas maksimal 15-18 siswa dengan 2 guru pendamping sehingga perhatian dan bimbingan dapat diberikan secara optimal." },
      { q: "Apa jam operasional sekolah?", a: "Senin-Jumat pukul 07:30-11:30 WIB, dan Sabtu pukul 07:30-10:30 WIB untuk kegiatan ekstrakurikuler." },
      { q: "Apakah orang tua bisa memantau perkembangan anak?", a: "Ya, kami memberikan laporan perkembangan mingguan melalui buku komunikasi dan aplikasi, serta rapor setiap akhir semester." },
    ],
  },
];

export const downloads = [
  { id: 1, title: "Brosur TK Melati 2024", description: "Brosur informasi lengkap tentang TK Melati", fileSize: "2.4 MB", fileType: "PDF", category: "brosur", icon: "FaFilePdf" },
  { id: 2, title: "Formulir Pendaftaran", description: "Formulir pendaftaran siswa baru", fileSize: "1.1 MB", fileType: "PDF", category: "formulir", icon: "FaFilePdf" },
  { id: 3, title: "Kalender Akademik 2024/2025", description: "Kalender akademik tahun ajaran 2024/2025", fileSize: "1.8 MB", fileType: "PDF", category: "kalender", icon: "FaFilePdf" },
  { id: 4, title: "Daftar Perlengkapan Siswa", description: "Daftar perlengkapan yang perlu disiapkan untuk siswa", fileSize: "0.5 MB", fileType: "PDF", category: "perlengkapan", icon: "FaFilePdf" },
  { id: 5, title: "Tata Tertib Sekolah", description: "Peraturan dan tata tertib TK Melati", fileSize: "0.9 MB", fileType: "PDF", category: "dokumen", icon: "FaFilePdf" },
  { id: 6, title: "Prosedur Keamanan Sekolah", description: "Panduan prosedur keamanan di lingkungan sekolah", fileSize: "0.7 MB", fileType: "PDF", category: "dokumen", icon: "FaFilePdf" },
  { id: 7, title: "Info Program Unggulan", description: "Informasi program unggulan TK Melati", fileSize: "1.5 MB", fileType: "PDF", category: "brosur", icon: "FaFilePdf" },
  { id: 8, title: "Formulir Daftar Ulang", description: "Formulir pendaftaran ulang siswa lama", fileSize: "0.8 MB", fileType: "PDF", category: "formulir", icon: "FaFilePdf" },
];

export const downloadCategories = [
  { id: "all", name: "Semua" },
  { id: "brosur", name: "Brosur" },
  { id: "formulir", name: "Formulir" },
  { id: "kalender", name: "Kalender" },
  { id: "perlengkapan", name: "Perlengkapan" },
  { id: "dokumen", name: "Dokumen" },
];

export const testimonials = [
  { id: 1, name: "Ibu Rina Wijaya", child: "Alisha (TK B)", photo: null, rating: 5, text: "TK Melati benar-benar tempat yang tepat untuk anak saya. Alisha berkembang pesat, tidak hanya secara akademik tapi juga karakter dan kepercayaan dirinya. Guru-gurunya sangat perhatian dan komunikatif." },
  { id: 2, name: "Bapak Andi Pratama", child: "Rafi (TK A)", photo: null, rating: 5, text: "Kami sangat bersyukur menemukan TK Melati. Rafi jadi lebih mandiri, percaya diri, dan setiap hari semangat berangkat ke sekolah. Program belajarnya sangat baik dan fasilitasnya lengkap." },
  { id: 3, name: "Ibu Siti Nurhaliza", child: "Dini (Kelompok Bermain)", photo: null, rating: 5, text: "Dini yang awalnya pemalu sekarang jadi lebih berani bersosialisasi. Guru-guru di TK Melati sangat sabar dan penuh kasih sayang. Lingkungan sekolah juga bersih dan nyaman." },
  { id: 4, name: "Bapak Dwi Susanto", child: "Bima (TK B)", photo: null, rating: 5, text: "Persiapan Bima masuk SD jadi sangat matang setelah di TK Melati. Calistungnya bagus, mandiri, dan yang terpenting dia menikmati proses belajarnya. Terima kasih TK Melati!" },
  { id: 5, name: "Ibu Nurul Aini", child: "Cahaya (TK A)", photo: null, rating: 4, text: "Cahaya sangat suka kegiatan cooking class dan outing class-nya. Belajar jadi menyenangkan. Komunikasi antara sekolah dan orang tua juga sangat baik melalui grup WhatsApp." },
  { id: 6, name: "Bapak Hendra Gunawan", child: "Sari (TK B)", photo: null, rating: 5, text: "Anak saya sudah 2 tahun di TK Melati, perkembangannya sangat signifikan. Saya merekomendasikan TK Melati untuk orang tua yang mencari pendidikan anak berkualitas." },
];

export const virtualTourScenes = [
  { id: 1, name: "Halaman Depan", description: "Area depan sekolah yang asri dan nyaman", image: `https://placehold.co/1200x600/4A90D9/FFFFFF?text=Halaman+Depan`, icon: "FaHome" },
  { id: 2, name: "Ruang Kelas", description: "Ruang kelas yang nyaman dan colorful", image: `https://placehold.co/1200x600/66BB6A/FFFFFF?text=Ruang+Kelas`, icon: "FaChalkboardTeacher" },
  { id: 3, name: "Taman Bermain", description: "Area bermain outdoor dengan berbagai fasilitas", image: `https://placehold.co/1200x600/FFB74D/FFFFFF?text=Taman+Bermain`, icon: "FaPlay" },
  { id: 4, name: "Perpustakaan", description: "Perpustakaan mini dengan koleksi buku anak", image: `https://placehold.co/1200x600/FF8A65/FFFFFF?text=Perpustakaan`, icon: "FaBookOpen" },
  { id: 5, name: "Mushola", description: "Mushola yang bersih dan nyaman", image: `https://placehold.co/1200x600/4A90D9/FFFFFF?text=Mushola`, icon: "FaMosque" },
  { id: 6, name: "Ruang Seni", description: "Ruang kreativitas dan seni anak", image: `https://placehold.co/1200x600/66BB6A/FFFFFF?text=Ruang+Seni`, icon: "FaPalette" },
  { id: 7, name: "Area Olahraga", description: "Lapangan untuk kegiatan olahraga", image: `https://placehold.co/1200x600/FFB74D/FFFFFF?text=Area+Olahraga`, icon: "FaRunning" },
  { id: 8, name: "Kantin Sehat", description: "Kantin dengan makanan sehat dan bergizi", image: `https://placehold.co/1200x600/FF8A65/FFFFFF?text=Kantin+Sehat`, icon: "FaUtensils" },
];

export const dailyActivitySchedule = [
  { time: "07:00 - 07:30", activity: "Penyambutan Siswa", description: "Guru menyambut kedatangan siswa dengan salam dan senyuman", icon: "FaSun", color: "#FFB74D" },
  { time: "07:30 - 08:00", activity: "Morning Circle", description: "Doa pagi, bernyanyi, dan berdiskusi tentang tema hari ini", icon: "FaPray", color: "#4A90D9" },
  { time: "08:00 - 09:00", activity: "Kegiatan Belajar Inti", description: "Pembelajaran tematik sesuai kurikulum", icon: "FaBook", color: "#66BB6A" },
  { time: "09:00 - 09:30", activity: "Snack Time", description: "Makan camilan sehat sambil belajar berbagi dan bersyukur", icon: "FaAppleAlt", color: "#FF8A65" },
  { time: "09:30 - 10:00", activity: "Bermain Outdoor", description: "Bermain bebas di taman atau area bermain", icon: "FaPlay", color: "#4A90D9" },
  { time: "10:00 - 10:30", activity: "Story Time", description: "Mendengarkan cerita yang mendidik dan interaktif", icon: "FaBookOpen", color: "#66BB6A" },
  { time: "10:30 - 11:00", activity: "Kegiatan Kreatif", description: "Menggambar, mewarnai, atau kerajinan tangan", icon: "FaPalette", color: "#FFB74D" },
  { time: "11:00 - 11:15", activity: "Refleksi & Doa Pulang", description: "Mengulas kegiatan hari ini dan doa pulang bersama", icon: "FaPray", color: "#FF8A65" },
  { time: "11:15 - 11:30", activity: "Persiapan Pulang", description: "Membereskan barang dan bersiap pulang", icon: "FaHome", color: "#4A90D9" },
];

export const foodMenu = [
  { day: "Senin", date: "", snack: "Bubur Kacang Hijau & Susu", fruit: "Pisang" },
  { day: "Selasa", date: "", snack: "Nasi Tim Ayam & Sayur", fruit: "Apel" },
  { day: "Rabu", date: "", snack: "Pasta Fusilli Saus Tomat", fruit: "Jeruk" },
  { day: "Kamis", date: "", snack: "Bubur Ayam & Telur", fruit: "Pepaya" },
  { day: "Jumat", date: "", snack: "Nasi Goreng Sayur & Nugget", fruit: "Semangka" },
  { day: "Sabtu", date: "", snack: "Pancake Buah & Susu", fruit: "Melon" },
];

export const adminMenuItems = [
  { name: "Dashboard", path: "/admin", icon: "FaTachometerAlt" },
  { name: "Banner", path: "/admin/banner", icon: "FaImages" },
  { name: "Profil Sekolah", path: "/admin/profil", icon: "FaSchool" },
  { name: "Guru & Staff", path: "/admin/guru", icon: "FaChalkboardTeacher" },
  { name: "Program", path: "/admin/program", icon: "FaBook" },
  { name: "Berita & Artikel", path: "/admin/berita", icon: "FaNewspaper" },
  { name: "Galeri & Album", path: "/admin/galeri", icon: "FaCamera" },
  { name: "Agenda & Kalender", path: "/admin/kalender", icon: "FaCalendarAlt" },
  { name: "Prestasi", path: "/admin/prestasi", icon: "FaTrophy" },
  { name: "PPDB", path: "/admin/ppdb", icon: "FaUserGraduate" },
  { name: "FAQ", path: "/admin/faq", icon: "FaQuestionCircle" },
  { name: "Download Center", path: "/admin/download", icon: "FaDownload" },
  { name: "Testimoni", path: "/admin/testimoni", icon: "FaStar" },
  { name: "Pendaftar PPDB", path: "/admin/pendaftar", icon: "FaUsers" },
  { name: "Hak Akses", path: "/admin/hak-akses", icon: "FaShieldAlt" },
  { name: "Pengaturan", path: "/admin/pengaturan", icon: "FaCog" },
];
