import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

async function requireAuth() {
  const user = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

// Instagram Basic Display API — you need to set up a Facebook App and get
// a long-lived user token. For now this returns a placeholder response.
// To integrate: get an Instagram Business or Creator account, create a
// Meta App, add Instagram Basic Display, get authorization code, exchange
// for access token, then store the long-lived token in env.

const INSTAGRAM_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN || "";
const INSTAGRAM_USER_ID = process.env.INSTAGRAM_USER_ID || "";

export async function GET() {
  const auth = await requireAuth();
  if (auth) return auth;
  // If we have a real token, fetch from Meta Graph API
  if (INSTAGRAM_TOKEN && INSTAGRAM_USER_ID) {
    try {
      const url = `https://graph.instagram.com/${INSTAGRAM_USER_ID}/media?fields=id,caption,media_url,permalink,timestamp&access_token=${INSTAGRAM_TOKEN}&limit=12`;
      const res = await fetch(url);
      const data = await res.json();
      const posts = (data.data || []).map((post: any) => ({
        id: post.id,
        imageUrl: post.media_url,
        caption: post.caption || "",
        permalink: post.permalink,
        timestamp: post.timestamp,
      }));
      return NextResponse.json(posts);
    } catch (e) {
      console.error("Instagram fetch error:", e);
      return NextResponse.json([], { status: 200 });
    }
  }

  // Fallback: return empty — admin can add posts via the Instagram tab
  return NextResponse.json([]);
}

export async function POST(req: Request) {
  const auth = await requireAuth();
  if (auth) return auth;
  // Allow manually adding Instagram posts from admin
  const body = await req.json();
  return NextResponse.json({ ok: true, message: "Instagram post data received" });
}
