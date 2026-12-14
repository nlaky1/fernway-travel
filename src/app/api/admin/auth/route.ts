import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { passcode } = await req.json();
    const expected = process.env.ADMIN_PASSCODE || "fernway2026";
    if (passcode === expected) {
      return NextResponse.json({ authenticated: true });
    }
    return NextResponse.json({ authenticated: false, error: "Invalid passcode" }, { status: 401 });
  } catch {
    return NextResponse.json({ authenticated: false, error: "Bad request" }, { status: 400 });
  }
}
