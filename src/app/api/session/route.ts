import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export async function GET() {
  const user = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return NextResponse.json({ authed: !!user });
}
