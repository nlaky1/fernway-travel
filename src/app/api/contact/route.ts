import { NextRequest, NextResponse } from "next/server";
import type { ContactInquiry } from "@/lib/fernwayTypes";
import {
  adminListResponse,
  forwardToSheet,
  isAdmin,
  makeId,
  unauthorized,
} from "@/lib/sheetWebhook";

// Inquiries live in the Google Sheet; this endpoint only returns the sheet link (admin only).
export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return unauthorized();
  return adminListResponse("contacts");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, destinationInterest, message, source } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const inquiry: ContactInquiry = {
      id: makeId("MSG"),
      name: String(name).trim(),
      email: String(email).trim(),
      phone: String(phone || "").trim(),
      subject: String(subject || "General Trip Inquiry").trim(),
      destinationInterest: String(destinationInterest || "General").trim(),
      message: String(message).trim(),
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
  if (!isAdmin(req)) return unauthorized();
  // Status now lives in the Google Sheet; edit it there.
  return NextResponse.json({ error: "Inquiries are managed in the Google Sheet." }, { status: 410 });
}
