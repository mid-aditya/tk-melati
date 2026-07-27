import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(articles);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  const article = await prisma.article.create({
    data: {
      title: data.title,
      slug: data.slug || data.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      excerpt: data.excerpt || "",
      content: data.content || "",
      image: data.image || null,
      published: data.published ?? true,
    },
  });
  return NextResponse.json(article, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const data = await req.json();
  const article = await prisma.article.update({
    where: { id: data.id },
    data: {
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      content: data.content,
      image: data.image,
      published: data.published,
    },
  });
  return NextResponse.json(article);
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.article.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
