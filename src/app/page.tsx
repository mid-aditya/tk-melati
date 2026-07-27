import { prisma } from "@/lib/prisma";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [config, stats, articles, teachers, facilities, extracurriculars, events, instagram, slidesData] = await Promise.all([
    prisma.siteConfig.findFirst(),
    prisma.schoolStat.findMany(),
    prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.teacher.findMany({ take: 8 }),
    prisma.facility.findMany(),
    prisma.extracurricular.findMany(),
    prisma.event.findMany({ orderBy: { date: "desc" }, take: 10 }),
    prisma.instagramPost.findMany({ orderBy: { timestamp: "desc" }, take: 8 }),
    prisma.slide.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
  ]);

  const slides = slidesData.length > 0 ? slidesData : [
    { id: "1", title: "Selamat Datang di TK Melati", subtitle: "Mendalami Manfaat Pentingnya Website Sekolah", image: "https://picsum.photos/seed/tk-slide1/1140/500", link: "/informasi" },
    { id: "2", title: "Pengalaman Belajar", subtitle: "Pengalaman Belajar di Luar Negeri bagi Siswa", image: "https://picsum.photos/seed/tk-slide2/1140/500", link: "/informasi" },
    { id: "3", title: "Inovasi Pembelajaran", subtitle: "Inovasi dalam Pembelajaran: Teknologi Terbaru", image: "https://picsum.photos/seed/tk-slide3/1140/500", link: "/informasi" },
  ];

  return <HomeClient config={config} stats={stats} articles={articles} teachers={teachers} facilities={facilities} extracurriculars={extracurriculars} events={events} instagram={instagram} slides={slides} />;
}
