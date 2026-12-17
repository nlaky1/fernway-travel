import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const WHATSAPP_FALLBACK =
  "Please message Pallavi on WhatsApp at +91 79999 19170 and we will register you directly.";

// IDs like FERN-REG-261217-K7QZ (date + 4 random chars from an unambiguous alphabet)
export function makeId(prefix: "REG" | "MSG"): string {
  const d = new Date();
  const yymmdd =
    String(d.getFullYear()).slice(2) +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(4);
  let suffix = "";
  for (let i = 0; i < 4; i++) suffix += alphabet[bytes[i] % alphabet.length];
  return `FERN-${prefix}-${yymmdd}-${suffix}`;
}

// Timing-safe check of the x-admin-passcode header against ADMIN_PASSCODE.
export function isAdmin(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PASSCODE;
  const given = req.headers.get("x-admin-passcode");
  if (!expected || !given) return false;
  const a = Buffer.from(given, "utf-8");
  const b = Buffer.from(expected, "utf-8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function adminListResponse(key: "registrations" | "contacts") {
  return NextResponse.json({ [key]: [], sheetUrl: process.env.ADMIN_SHEET_URL || null });
}

// Forwards a lead to the Google Apps Script webhook. Returns an error response or null on success.
export async function forwardToSheet(
  kind: "registration" | "contact",
  id: string,
  createdAt: string,
  fields: Record<string, unknown>
): Promise<NextResponse | null> {
  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error("[sheetWebhook] CONFIG ERROR: SHEET_WEBHOOK_URL and/or SHEET_WEBHOOK_SECRET is not set.");
    return NextResponse.json(
      { error: `We could not save your details right now. ${WHATSAPP_FALLBACK}` },
      { status: 503 }
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      redirect: "follow",
      body: JSON.stringify({ secret, kind, id, createdAt, ...fields }),
      signal: controller.signal,
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json || json.ok !== true) {
      console.error(
        `[sheetWebhook] webhook rejected ${kind} ${id}: http ${res.status}, error=${json?.error ?? "unparseable response"}`
      );
      throw new Error("webhook failure");
    }
    return null;
  } catch (err) {
    if ((err as Error).message !== "webhook failure") {
      console.error(`[sheetWebhook] webhook request failed for ${kind} ${id}: ${(err as Error).name}`);
    }
    return NextResponse.json(
      { error: `We could not save your details right now. ${WHATSAPP_FALLBACK}` },
      { status: 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}
