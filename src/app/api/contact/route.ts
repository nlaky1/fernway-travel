import { NextRequest, NextResponse } from "next/server";
import type { ContactInquiry } from "@/lib/fernwayTypes";
import {
  adminListResponse,
  adminSetStatus,
  forwardToSheet,
  isAdmin,
  makeId,
  unauthorized,
} from "@/lib/sheetWebhook";
import {
  EMAIL_RE,
  PHONE_RE,
  badRequest,
  guardPost,
  isKnownInterest,
  rateLimited,
  readJsonObject,
  str,
  tooMany,
} from "@/lib/security";

// Inquiries live in the Google Sheet; admin GET reads them back from it.
export async function GET(req: NextRequest) {
  if (rateLimited(req, "adminget", 30)) return tooMany();
  if (!isAdmin(req)) return unauthorized();
  return await adminListResponse("contacts");
}

export async function POST(req: NextRequest) {
  const blocked = guardPost(req);
  if (blocked) return blocked;
  if (rateLimited(req, "lead", 5)) return tooMany();
  try {
    const body = await readJsonObject(req);
    if (!body) return badRequest("Invalid request payload.");

    // Explicit allowlist: only these fields are read; everything else is ignored.
    const name = str(body.name, 100);
    const email = str(body.email, 254);
    const phone = str(body.phone, 20);
    const subject = str(body.subject, 200);
    const destinationInterest = str(body.destinationInterest, 200);
    const message = str(body.message, 2000);
    const source = body.source;

    if (!name || !email || !message) {
      return badRequest("Name, email, and message are required.");
    }
    if (phone === null || subject === null || destinationInterest === null) {
      return badRequest("One or more fields are too long or invalid.");
    }
    if (!EMAIL_RE.test(email)) return badRequest("Please enter a valid email address.");
    if (phone && !PHONE_RE.test(phone)) return badRequest("Please enter a valid phone number.");
    if (destinationInterest && !isKnownInterest(destinationInterest)) return badRequest("Unknown tour package.");

    const inquiry: ContactInquiry = {
      id: makeId("MSG"),
      name,
      email,
      phone,
      subject: subject || "General Trip Inquiry",
      destinationInterest: destinationInterest || "General",
      message,
      status: "New",
      createdAt: new Date().toISOString(),
    };

    const failure = await forwardToSheet("contact", inquiry.id, inquiry.createdAt, {
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      subject: inquiry.subject,
      destinationInterest: inquiry.destinationInterest,
      message: inquiry.message,
      source: source === "website-query-modal" ? "website-query-modal" : "website-contact",
    });
    if (failure) return failure;

    return NextResponse.json({ contact: inquiry, ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (rateLimited(req, "adminpatch", 30)) return tooMany();
  if (!isAdmin(req)) return unauthorized();
  // Writes the status into the Google Sheet (the sheet stays the single source of truth).
  return adminSetStatus(req, "contacts");
}
