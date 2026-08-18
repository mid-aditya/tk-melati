import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

async function requireAuth() {
  const user = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

export async function GET() {
  const auth = await requireAuth();
  if (auth) return auth;
  const config = await prisma.siteConfig.findFirst();
  return NextResponse.json(config ?? {});
}

export async function PUT(req: Request) {
  const auth = await requireAuth();
  if (auth) return auth;
  const body = await req.json();
  const config = await prisma.siteConfig.upsert({
    where: { id: "default" },
    update: body,
    create: { id: "default", ...body },
  });
  return NextResponse.json(config);
}
