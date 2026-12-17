import { NextRequest, NextResponse } from "next/server";
import type { TripRegistration } from "@/lib/fernwayTypes";
import { TRIPS } from "@/lib/tripsData";
import {
  adminListResponse,
  forwardToSheet,
  isAdmin,
  makeId,
  unauthorized,
} from "@/lib/sheetWebhook";

// Registrations live in the Google Sheet; this endpoint only returns the sheet link (admin only).
export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return unauthorized();
  return adminListResponse("registrations");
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
      id: makeId("REG"),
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

    const failure = await forwardToSheet("registration", registration.id, registration.createdAt, {
      fullName: registration.fullName,
      email: registration.email,
      phone: registration.phone,
      city: registration.city,
      destination: registration.destination,
      travelType: registration.travelType,
      emergencyContactName: registration.emergencyContactName,
      emergencyContactPhone: registration.emergencyContactPhone,
      dietaryOrNotes: registration.dietaryOrNotes,
      agreedSafetyCharter: registration.agreedSafetyCharter,
      source: "website-register",
    });
    if (failure) return failure;

    // Price note (if the trip has one) is returned from the server so it is not shipped in public pages.
    const trip = TRIPS.find((t) => registration.destination.startsWith(t.destination));
    return NextResponse.json(
      { registration, priceNote: trip?.priceNote ?? null, ok: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAdmin(req)) return unauthorized();
  // Status now lives in the Google Sheet; edit it there.
  return NextResponse.json(
    { error: "Registrations are managed in the Google Sheet." },
    { status: 410 }
  );
}
