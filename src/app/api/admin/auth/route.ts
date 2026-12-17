import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { guardPost, rateLimited, tooMany } from "@/lib/security";

export async function POST(req: NextRequest) {
  const blocked = guardPost(req);
  if (blocked) return blocked;
  if (rateLimited(req, "auth", 5)) return tooMany();
  try {
    const { passcode } = await req.json();
    const expected = process.env.ADMIN_PASSCODE;

    if (!expected) {
      return NextResponse.json(
        { authenticated: false, error: "Admin passcode is not configured on the server." },
        { status: 500 }
      );
    }

    if (typeof passcode !== "string" || !passcode) {
      return NextResponse.json({ authenticated: false, error: "Invalid passcode" }, { status: 401 });
    }

    const a = Buffer.from(passcode, "utf-8");
    const b = Buffer.from(expected, "utf-8");
    const isMatch = a.length === b.length && crypto.timingSafeEqual(a, b);

    if (isMatch) {
      return NextResponse.json({ authenticated: true });
    }
    return NextResponse.json({ authenticated: false, error: "Invalid passcode" }, { status: 401 });
  } catch {
    return NextResponse.json({ authenticated: false, error: "Bad request" }, { status: 400 });
  }
}
