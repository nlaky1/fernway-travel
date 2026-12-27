import { NextRequest, NextResponse } from "next/server";
import type { TripRegistration } from "@/lib/fernwayTypes";
import { TRIPS } from "@/lib/tripsData";
import {
  adminListResponse,
  adminSetStatus,
  forwardToSheet,
  isAdmin,
  makeId,
  paymentToken,
  unauthorized,
} from "@/lib/sheetWebhook";
import {
  EMAIL_RE,
  PHONE_RE,
  badRequest,
  guardPost,
  isKnownTrip,
  rateLimited,
  readJsonObject,
  str,
  tooMany,
} from "@/lib/security";

const TRAVEL_TYPES = ["Solo Traveler", "Mother & Daughter", "Friends / Sisters Duo", "Custom Group"] as const;

// Registrations live in the Google Sheet; admin GET reads them back from it.
export async function GET(req: NextRequest) {
  if (rateLimited(req, "adminget", 30)) return tooMany();
  if (!isAdmin(req)) return unauthorized();
  return await adminListResponse("registrations");
}

export async function POST(req: NextRequest) {
  const blocked = guardPost(req);
  if (blocked) return blocked;
  if (rateLimited(req, "lead", 5)) return tooMany();
  try {
    const body = await readJsonObject(req);
    if (!body) return badRequest("Invalid request payload.");

    // Explicit allowlist: only these fields are read; everything else is ignored.
    const fullName = str(body.fullName, 100);
    const email = str(body.email, 254);
    const phone = str(body.phone, 20);
    const city = str(body.city, 100);
    const destination = str(body.destination, 200);
    const emergencyContactName = str(body.emergencyContactName, 100);
    const emergencyContactPhone = str(body.emergencyContactPhone, 20);
    const medicalCondition = str(body.medicalCondition, 500);
    const dietaryOrNotes = str(body.dietaryOrNotes, 1000);

    if (!fullName || !email || !phone || !destination) {
      return badRequest("Full name, email, phone, and tour package are required.");
    }
    if (
      email === null ||
      city === null ||
      emergencyContactName === null ||
      medicalCondition === null ||
      dietaryOrNotes === null ||
      emergencyContactPhone === null
    ) {
      return badRequest("One or more fields are too long or invalid.");
    }
    if (!EMAIL_RE.test(email)) return badRequest("Please enter a valid email address.");
    if (!PHONE_RE.test(phone) || (emergencyContactPhone && !PHONE_RE.test(emergencyContactPhone))) {
      return badRequest("Please enter a valid phone number.");
    }
    if (!isKnownTrip(destination)) return badRequest("Unknown tour package.");
    const travelType = TRAVEL_TYPES.find((t) => t === body.travelType) ?? "Solo Traveler";
    const utm = typeof body.utm === "string" ? body.utm.trim().toLowerCase().slice(0, 80) : "";
    const source = /^[a-z0-9_.\-/]+$/.test(utm) ? `website-register | ${utm}` : "website-register";

    const registration: TripRegistration = {
      id: makeId("REG"),
      fullName,
      email,
      phone,
      city: city || "Bhopal",
      destination,
      travelType,
      emergencyContactName,
      emergencyContactPhone,
      medicalCondition,
      dietaryOrNotes,
      agreedSafetyCharter: body.agreedSafetyCharter === true,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const combinedNotes = [
      medicalCondition ? `Medical condition: ${medicalCondition}` : "",
      dietaryOrNotes,
    ]
      .filter(Boolean)
      .join(" | ");

    const failure = await forwardToSheet("registration", registration.id, registration.createdAt, {
      fullName: registration.fullName,
      email: registration.email,
      phone: registration.phone,
      city: registration.city,
      destination: registration.destination,
      travelType: registration.travelType,
      emergencyContactName: registration.emergencyContactName,
      emergencyContactPhone: registration.emergencyContactPhone,
      medicalCondition: registration.medicalCondition || "",
      dietaryOrNotes: combinedNotes,
      agreedSafetyCharter: registration.agreedSafetyCharter,
      source,
    });
    if (failure) return failure;

    // Price note (if the trip has one) is returned from the server so it is not shipped in public pages.
    const trip = TRIPS.find((t) => registration.destination.startsWith(t.destination));
    return NextResponse.json(
      { registration, priceNote: trip?.priceNote ?? null, paymentToken: paymentToken(registration.id), ok: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (rateLimited(req, "adminpatch", 30)) return tooMany();
  if (!isAdmin(req)) return unauthorized();
  // Writes the status into the Google Sheet (the sheet stays the single source of truth).
  return adminSetStatus(req, "registrations");
}
