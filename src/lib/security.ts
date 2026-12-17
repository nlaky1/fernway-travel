import { NextRequest, NextResponse } from "next/server";
import { TRIPS } from "@/lib/tripsData";
import { TOUR_PACKAGES_LIST } from "@/lib/fernwayTypes";

// In-memory per-IP rate limit. NOTE: per serverless instance only (not shared across
// instances); Vercel Firewall / WAF rate limiting is the stronger option.
const buckets = new Map<string, number[]>();

export function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0].trim() : req.headers.get("x-real-ip")) || "unknown";
}

export function rateLimited(req: NextRequest, bucket: string, max = 5, windowMs = 60_000): boolean {
  const key = `${bucket}:${clientIp(req)}`;
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (hits.length >= max) {
    buckets.set(key, hits);
    return true;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) {
    Array.from(buckets.entries()).forEach(([k, v]) => {
      if (!v.some((t: number) => now - t < windowMs)) buckets.delete(k);
    });
  }
  return false;
}

export function resetRateLimits() {
  buckets.clear();
}

export function tooMany() {
  return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
}

const MAX_BODY = 10_000;
const ALLOWED_ORIGINS = ["https://fernway.in", "https://www.fernway.in"];

// Same-origin + JSON-only guard. Returns an error response, or null if OK.
export function guardPost(req: NextRequest): NextResponse | null {
  const ct = req.headers.get("content-type") || "";
  if (!ct.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  }
  const origin = req.headers.get("origin");
  if (origin) {
    let host = "";
    try {
      host = new URL(origin).host;
    } catch {
      /* invalid origin */
    }
    const ok =
      ALLOWED_ORIGINS.includes(origin) ||
      /^http:\/\/localhost(:\d+)?$/.test(origin) ||
      (host !== "" && host === req.headers.get("host")); // same host, incl. Vercel previews
    if (!ok) return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_BODY) return NextResponse.json({ error: "Request too large." }, { status: 413 });
  return null;
}

// Reads the JSON body with a hard size cap. Returns a plain object or null.
export async function readJsonObject(req: NextRequest): Promise<Record<string, unknown> | null> {
  const text = await req.text();
  if (text.length > MAX_BODY) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

// Optional/required string field with trim + max length. Returns null if invalid type or too long.
export function str(v: unknown, max: number): string | null {
  if (v === undefined || v === null) return "";
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t.length > max ? null : t;
}

export const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
export const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;

export function isKnownTrip(dest: string): boolean {
  return TRIPS.some((t) => dest.startsWith(t.destination)) || TOUR_PACKAGES_LIST.includes(dest);
}
export function isKnownInterest(dest: string): boolean {
  return dest === "General" || dest === "Custom Women's Group" || isKnownTrip(dest);
}
