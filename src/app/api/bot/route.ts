import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

async function requireAuth() {
  const user = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

const models: Record<string, any> = {
  teachers: prisma.teacher,
  events: prisma.event,
  facilities: prisma.facility,
  extracurriculars: prisma.extracurricular,
  stats: prisma.schoolStat,
  articles: prisma.article,
  galleryItems: prisma.galleryItem,
  slides: prisma.slide,
  contentBlocks: prisma.contentBlock,
  instagramPosts: prisma.instagramPost,
};

const searchFields: Record<string, string> = {
  teachers: "name",
  events: "title",
  facilities: "name",
  extracurriculars: "name",
  galleryItems: "caption",
  instagramPosts: "caption",
};

const sortFields: Record<string, any> = {
  events: { date: "desc" },
  articles: { createdAt: "desc" },
  slides: { sortOrder: "asc" },
  galleryItems: { createdAt: "desc" },
  instagramPosts: { timestamp: "desc" },
};

export async function GET(req: NextRequest) {
  const auth = await requireAuth();
  if (auth) return auth;
  const type = req.nextUrl.searchParams.get("type") || "teachers";
  const model = models[type];
  if (!model) return NextResponse.json({ error: "Unknown resource" }, { status: 400 });

  const q = req.nextUrl.searchParams.get("q")?.toLowerCase();
  const orderBy = sortFields[type];
  let data = orderBy ? await model.findMany({ orderBy }) : await model.findMany();
  if (q && searchFields[type]) {
    data = data.filter((d: any) => d[searchFields[type]]?.toLowerCase().includes(q));
  }
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if (auth) return auth;
  const body = await req.json();
  const type = req.nextUrl.searchParams.get("type") || (body._type || "teachers");
  const model = models[type];
  if (!model) return NextResponse.json({ error: "Unknown resource" }, { status: 400 });

  switch (type) {
    case "teachers":
      return NextResponse.json(await prisma.teacher.create({ data: { name: body.name, title: body.title || "Guru" } }), { status: 201 });
    case "events":
      return NextResponse.json(await prisma.event.create({ data: { title: body.title, date: new Date(body.date), type: body.type || "academic" } }), { status: 201 });
    default:
      const item = await model.create({ data: body });
      return NextResponse.json(item, { status: 201 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAuth();
  if (auth) return auth;
  const body = await req.json();
  const type = req.nextUrl.searchParams.get("type") || (body._type || "teachers");
  const model = models[type];
  if (!model) return NextResponse.json({ error: "Unknown resource" }, { status: 400 });

  const { id, ...data } = body;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const item = await model.update({ where: { id }, data });
  return NextResponse.json(item);
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAuth();
  if (auth) return auth;
  const type = req.nextUrl.searchParams.get("type") || "teachers";
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const model = models[type];
  if (!model) return NextResponse.json({ error: "Unknown resource" }, { status: 400 });

  await model.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
