import { NextRequest, NextResponse } from "next/server";
import {
  addRegistration,
  getRegistrations,
  updateRegistrationStatus,
  RegistrationStatus,
  TripRegistration,
} from "@/lib/fernwayStore";

export async function GET() {
  const registrations = getRegistrations();
  return NextResponse.json({ registrations });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      city,
      destination,
      travelType,
      emergencyContactName,
      emergencyContactPhone,
      dietaryOrNotes,
      agreedSafetyCharter,
    } = body;

    if (!fullName || !email || !phone || !destination) {
      return NextResponse.json(
        { error: "Full name, email, phone, and tour package are required." },
        { status: 400 }
      );
    }

    const registration: TripRegistration = {
      id: `FERN-REG-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      city: String(city || "Bhopal").trim(),
      destination: String(destination).trim(),
      travelType: travelType || "Solo Traveler",
      emergencyContactName: String(emergencyContactName || "").trim(),
      emergencyContactPhone: String(emergencyContactPhone || "").trim(),
      dietaryOrNotes: String(dietaryOrNotes || "").trim(),
      agreedSafetyCharter: Boolean(agreedSafetyCharter),
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    addRegistration(registration);
    return NextResponse.json({ registration, ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body as { id?: string; status?: RegistrationStatus };
    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required." }, { status: 400 });
    }
    const updated = updateRegistrationStatus(id, status);
    return NextResponse.json({ registration: updated, ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update registration." }, { status: 400 });
  }
}
