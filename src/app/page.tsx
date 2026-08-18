import { prisma } from "@/lib/prisma";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [config, stats, articles, teachers, facilities, extracurriculars, events, instagram, slides] = await Promise.all([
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

  return (
    <HomeClient
      config={config}
      stats={stats}
      articles={articles}
      teachers={teachers}
      facilities={facilities}
      extracurriculars={extracurriculars}
      events={events}
      instagram={instagram}
      slides={slides}
    />
  );
}
