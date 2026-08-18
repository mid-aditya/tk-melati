import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword, SESSION_COOKIE, sessionCookieOptions, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  const { username, password } = await req.json();
  const user = await prisma.adminUser.findUnique({ where: { username } });
  if (!user) {
    return NextResponse.json({ error: "Username atau password salah" }, { status: 401 });
  }
  if (!verifyPassword(password, user.password)) {
    return NextResponse.json({ error: "Username atau password salah" }, { status: 401 });
  }

  // Upgrade legacy plaintext passwords on successful login
  if (!user.password.startsWith("scrypt$")) {
    await prisma.adminUser.update({
      where: { id: user.id },
      data: { password: hashPassword(password) },
    });
  }

  const token = createSession(user.username);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
}
