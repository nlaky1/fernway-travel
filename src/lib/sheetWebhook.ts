import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  CONTACT_STATUSES,
  REGISTRATION_STATUSES,
  type ContactInquiry,
  type TripRegistration,
} from "./fernwayTypes";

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

// Per-registration token so only the person who registered can report a payment for that Reg ID.
export function paymentToken(id: string): string | null {
  const secret = process.env.SHEET_WEBHOOK_SECRET;
  if (!secret) return null;
  return crypto.createHmac("sha256", secret).update(`pay:${id}`).digest("base64url").slice(0, 32);
}

export function isValidPaymentToken(id: string, token: unknown): boolean {
  const expected = paymentToken(id);
  if (!expected || typeof token !== "string" || token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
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

type Which = "registrations" | "contacts";
type Row = Record<string, string>;

// Calls the Apps Script with an admin action. Returns the parsed JSON, or null on any failure.
async function callSheet(fields: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error("[sheetWebhook] CONFIG ERROR: SHEET_WEBHOOK_URL and/or SHEET_WEBHOOK_SECRET is not set.");
    return null;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      redirect: "follow",
      body: JSON.stringify({ secret, ...fields }),
      signal: controller.signal,
    });
    const json = await res.json().catch(() => null);
    return res.ok && json && typeof json === "object" ? (json as Record<string, unknown>) : null;
  } catch (err) {
    console.error(`[sheetWebhook] admin ${String(fields.kind)} failed: ${(err as Error).name}`);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

const pick = <T extends string>(v: string, allowed: readonly T[], dflt: T): T =>
  (allowed as readonly string[]).includes(v) ? (v as T) : dflt;

export function rowToRegistration(r: Row): TripRegistration {
  const regId = (r["Reg ID"] || "").trim();
  return {
    id: regId || `ROW-${r._row}`,
    editable: regId !== "",
    createdAt: r["Timestamp"] || "",
    destination: r["Trip"] || "",
    fullName: r["Full name"] || "",
    phone: r["WhatsApp"] || "",
    email: r["Email"] || "",
    city: r["City"] || "",
    travelType: (r["Travelling as"] || "Solo Traveler") as TripRegistration["travelType"],
    emergencyContactName: r["Emergency contact name"] || "",
    emergencyContactPhone: r["Emergency contact phone"] || "",
    dietaryOrNotes: r["Notes"] || "",
    agreedSafetyCharter: r["Consent"] === "Yes",
    source: r["Source"] || "",
    status: pick(r["Payment status"] || "", REGISTRATION_STATUSES, "Pending"),
    amountPaid: r["Amount paid (₹)"] || "",
    paymentDate: r["Payment date"] || "",
    upiRef: r["UPI ref / screenshot"] || "",
    seatConfirmed: r["Seat confirmed"] || "",
    adminNotes: r["Pallavi's notes"] || "",
  };
}

export function rowToContact(r: Row): ContactInquiry {
  const id = (r["ID"] || "").trim();
  return {
    id: id || `ROW-${r._row}`,
    editable: id !== "",
    createdAt: r["Timestamp"] || "",
    name: r["Name"] || "",
    email: r["Email"] || "",
    phone: r["Phone"] || "",
    subject: r["Subject"] || "",
    destinationInterest: r["Trip interest"] || "",
    message: r["Message"] || "",
    source: r["Source"] || "",
    status: pick(r["Status"] || "", CONTACT_STATUSES, "New"),
  };
}

// Admin GET: rows read live from the Google Sheet (newest first).
export async function adminListResponse(key: Which) {
  const sheetUrl = process.env.ADMIN_SHEET_URL || null;
  const json = await callSheet({ kind: "list", which: key });
  if (!json || json.ok !== true || !Array.isArray(json.rows)) {
    return NextResponse.json(
      { [key]: [], sheetUrl, error: "Could not read the Google Sheet. Open the sheet directly." },
      { status: 502 }
    );
  }
  const rows = (json.rows as Row[]).filter((r) => r && typeof r === "object");
  const items = (key === "registrations" ? rows.map(rowToRegistration) : rows.map(rowToContact)).reverse();
  return NextResponse.json({ [key]: items, sheetUrl });
}

// Admin PATCH: sets the status cell in the sheet for one row (by its ID).
export async function adminSetStatus(req: NextRequest, key: Which) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
  const { id, status } = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const allowed: readonly string[] = key === "registrations" ? REGISTRATION_STATUSES : CONTACT_STATUSES;
  if (typeof id !== "string" || !/^[A-Za-z0-9-]{1,40}$/.test(id) || id.startsWith("ROW-")) {
    return NextResponse.json({ error: "This row has no ID. Edit it in the Google Sheet." }, { status: 400 });
  }
  if (typeof status !== "string" || !allowed.includes(status)) {
    return NextResponse.json({ error: "Unknown status." }, { status: 400 });
  }
  const json = await callSheet({ kind: "setStatus", which: key, id, status });
  if (json?.ok === true) return NextResponse.json({ ok: true, id, status });
  if (json?.error === "not found") return NextResponse.json({ error: "Not found in the sheet." }, { status: 404 });
  return NextResponse.json({ error: "Could not update the Google Sheet." }, { status: 502 });
}

// Forwards a lead to the Google Apps Script webhook. Returns an error response or null on success.
export async function forwardToSheet(
  kind: "registration" | "contact" | "payment",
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
