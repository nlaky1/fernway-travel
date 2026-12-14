import { NextRequest, NextResponse } from "next/server";
import {
  addContact,
  getContacts,
  updateContactStatus,
  ContactInquiry,
  ContactStatus,
} from "@/lib/fernwayStore";

export async function GET() {
  const contacts = getContacts();
  return NextResponse.json({ contacts });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, destinationInterest, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const inquiry: ContactInquiry = {
      id: `FERN-MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: String(name).trim(),
      email: String(email).trim(),
      phone: String(phone || "").trim(),
      subject: String(subject || "General Trip Inquiry").trim(),
      destinationInterest: String(destinationInterest || "General").trim(),
      message: String(message).trim(),
      status: "New",
      createdAt: new Date().toISOString(),
    };

    addContact(inquiry);
    return NextResponse.json({ contact: inquiry, ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body as { id?: string; status?: ContactStatus };
    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required." }, { status: 400 });
    }
    const updated = updateContactStatus(id, status);
    return NextResponse.json({ contact: updated, ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update inquiry." }, { status: 400 });
  }
}
