import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Site config
  await prisma.siteConfig.upsert({
    where: { id: "default" },
    update: {},
    create: {
      schoolName: "Taman Kanak-kanak Melati",
      address: "Kp. Cipayung Girang RT 002 RW 006, Ds. Cipayung, Kec. Megamendung, Kab. Bogor",
      phone: "089673348218",
      email: "tk.melati1978@gmail.com",
      whatsapp: "6289673348218",
      instagramUrl: "https://www.instagram.com/tk_melati_cipayunggirang",
      youtubeUrl: "https://www.youtube.com/@tkmelati1978",
      tiktokUrl: "https://www.tiktok.com/@tkmelati.cipayunggirang",
      principalName: "Ahmad Hidayat Ali, M.Pd",
      welcomeMsg: "Selamat datang di TK Melati. Kami berkomitmen untuk memberikan pendidikan terbaik bagi putra-putri Anda dalam suasana yang nyaman, aman, dan menyenangkan.",
    },
  });

  // Admin user (password: admin123)
  await prisma.adminUser.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: "admin123",
    },
  });

  // School stats
  const stats = [
    { label: "Guru & Staf", value: "75" },
    { label: "Siswa", value: "1250" },
    { label: "Rombel", value: "45" },
  ];
  for (const s of stats) {
    await prisma.schoolStat.upsert({
      where: { label: s.label },
      update: { value: s.value },
      create: s,
    });
  }

  // Articles
  const articles = [
    {
      title: "Mendalami Manfaat Pentingnya Website Sekolah",
      slug: "mendalami-manfaat-pentingnya-website-sekolah",
      excerpt: "Website sekolah menjadi salah satu media informasi dan komunikasi yang penting di era digital ini.",
      content: "Website sekolah menjadi salah satu media informasi dan komunikasi yang penting di era digital ini. Dengan website, sekolah dapat menyampaikan informasi secara cepat dan akurat kepada siswa, orang tua, dan masyarakat luas.",
      image: "https://picsum.photos/seed/artikel1/800/500",
    },
    {
      title: "Menjelajahi Keajaiban Sains: Eksperimen Seru di Laboratorium Sekolah Kami!",
      slug: "menjelajahi-keajaiban-sains-eksperimen-seru-di-laboratorium-sekolah-kami",
      excerpt: "Kegiatan praktikum sains yang menyenangkan bagi siswa-siswi TK Melati.",
      content: "Kegiatan praktikum sains merupakan salah satu metode pembelajaran yang efektif untuk mengenalkan konsep-konsep dasar sains kepada anak usia dini. Di TK Melati, kami rutin mengadakan eksperimen seru di laboratorium.",
      image: "https://picsum.photos/seed/artikel2/800/500",
    },
    {
      title: "Mengasah Bakat Seni: Workshop Lukisan dan Seni Kerajinan untuk Siswa Sekolah",
      slug: "mengasah-bakat-seni-workshop-lukisan-dan-seni-kerajinan-untuk-siswa-sekolah",
      excerpt: "Workshop seni untuk mengembangkan kreativitas dan bakat seni siswa.",
      content: "Workshop lukisan dan seni kerajinan merupakan kegiatan rutin yang kami selenggarakan untuk mengasah bakat seni siswa-siswi TK Melati. Kegiatan ini bertujuan untuk mengembangkan kreativitas dan imajinasi anak.",
      image: "https://picsum.photos/seed/artikel3/800/500",
    },
    {
      title: "Pentingnya Kesehatan Mental: Tips dan Sumber Daya bagi Siswa dan Orang Tua",
      slug: "pentingnya-kesehatan-mental-tips-dan-sumber-daya-bagi-siswa-dan-orang-tua",
      excerpt: "Edukasi tentang pentingnya kesehatan mental bagi anak usia dini.",
      content: "Kesehatan mental anak usia dini merupakan aspek penting yang perlu diperhatikan oleh orang tua dan pendidik. TK Melati berkomitmen untuk menciptakan lingkungan yang mendukung perkembangan mental yang sehat.",
      image: "https://picsum.photos/seed/artikel4/800/500",
    },
    {
      title: "Membangun Masa Depan: Panduan Karir bagi Siswa",
      slug: "membangun-masa-depan-panduan-karir-bagi-siswa-sma",
      excerpt: "Panduan untuk membantu siswa mempersiapkan masa depan mereka sejak dini.",
      content: "Meskipun masih di tingkat TK, kami percaya bahwa menanamkan nilai-nilai dan keterampilan dasar sejak dini sangat penting untuk masa depan anak. TK Melati memiliki program pengembangan karakter yang komprehensif.",
      image: "https://picsum.photos/seed/artikel5/800/500",
    },
  ];
  for (const a of articles) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: {},
      create: a,
    });
  }

  // Teachers
  const teachers = [
    { name: "Dedi Supriatna S.Pd", title: "Guru Kelas" },
    { name: "Dian Sulastri M.Pd", title: "Guru Pendamping" },
    { name: "Dinda Oktaviani M.Pd", title: "Guru Kelas" },
    { name: "Eka Lestari M.Pd", title: "Guru Pendamping" },
    { name: "Fadli Ramadhan S.Pd", title: "Guru Olahraga" },
    { name: "Agus Salim S.Pd", title: "Guru Agama" },
    { name: "Ahmad Rafiq S.Pd", title: "Guru Seni" },
    { name: "Alif Fadlan S.Pd", title: "Guru Musik" },
    { name: "Dedi Kurniawan S.Pd", title: "Guru Kelas" },
  ];
  for (const t of teachers) {
    await prisma.teacher.create({ data: t });
  }

  // Events
  const events = [
    { title: "Pembagian Buku Laporan Hasil Belajar (LHB)", date: new Date("2023-12-15"), type: "academic" },
    { title: "Libur Semester Ganjil", date: new Date("2023-12-16"), type: "holiday" },
    { title: "Libur Umum (Hari Raya Natal 2023)", date: new Date("2023-12-24"), type: "holiday" },
    { title: "Masa Sanggah Kuota Sekolah SNBP", date: new Date("2023-12-28"), type: "academic" },
    { title: "Hari pertama sekolah (HP) dan Awal Semester Ganjil", date: new Date("2023-07-10"), type: "academic" },
    { title: "Masa Pengenalan Lingkungan Sekolah (MPLS)", date: new Date("2023-07-10"), type: "academic" },
    { title: "Libur kenaikan kelas", date: new Date("2023-07-01"), type: "holiday" },
    { title: "Libur Umum (Tahun Baru Islam 1444 H)", date: new Date("2023-07-19"), type: "holiday" },
    { title: "Rapat Orang Tua Siswa Kelas 12", date: new Date("2023-05-11"), type: "other" },
    { title: "Kalulusan Siswa Kelas 12 Tahun Pelajaran 2023/2024", date: new Date("2024-06-10"), type: "academic" },
  ];
  for (const e of events) {
    await prisma.event.create({ data: e });
  }

  // Facilities
  const facilities = [
    { name: "Lapangan Volly", slug: "lapangan-volly", description: "Lapangan volly yang luas untuk kegiatan olahraga siswa." },
    { name: "Perpustakaan", slug: "perpustakaan", description: "Perpustakaan dengan koleksi buku yang lengkap untuk siswa." },
    { name: "Auditorium", slug: "auditorium", description: "Auditorium serbaguna untuk acara sekolah." },
    { name: "Laboratorium", slug: "laboratorium", description: "Laboratorium sains untuk praktikum siswa." },
    { name: "Laboratorium Komputer", slug: "laboratorium-komputer", description: "Laboratorium komputer dengan perangkat modern." },
    { name: "Lapangan Basket", slug: "lapangan-basket", description: "Lapangan basket untuk kegiatan ekstrakurikuler." },
    { name: "Lapangan Futsal", slug: "lapangan-futsal", description: "Lapangan futsal untuk olahraga siswa." },
  ];
  for (const f of facilities) {
    await prisma.facility.upsert({ where: { slug: f.slug }, update: {}, create: f });
  }

  // Extracurriculars
  const ekskuls = [
    { name: "Renang", slug: "renang", description: "Kegiatan renang untuk mengembangkan keterampilan motorik." },
    { name: "Tenis", slug: "tenis", description: "Latihan tenis untuk siswa." },
    { name: "Volly Ball", slug: "volly-ball", description: "Tim volly ball sekolah." },
    { name: "Basket Ball", slug: "basket-ball", description: "Tim basket sekolah." },
    { name: "BKC", slug: "bkc", description: "Bina Karakter Cerdas." },
    { name: "Computer Fanc Club", slug: "computer-fanc-club", description: "Klub komputer untuk siswa." },
    { name: "English Club", slug: "english-club", description: "Klub bahasa Inggris." },
    { name: "Ikatan Remaja Mesjid", slug: "ikatan-remaja-mesjid", description: "Kegiatan keagamaan siswa." },
    { name: "Palang Merah Remaja", slug: "palang-merah-remaja", description: "Kegiatan PMR sekolah." },
    { name: "Paskibra", slug: "paskibra", description: "Pasukan pengibar bendera." },
  ];
  for (const e of ekskuls) {
    await prisma.extracurricular.upsert({ where: { slug: e.slug }, update: {}, create: e });
  }

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
