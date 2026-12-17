import { NextRequest, NextResponse } from "next/server";
import { forwardToSheet, isValidPaymentToken } from "@/lib/sheetWebhook";
import { badRequest, guardPost, rateLimited, readJsonObject, tooMany } from "@/lib/security";

const REG_ID_RE = /^FERN-REG-\d{6}-[A-Z0-9]{4}$/;
const UPI_REF_RE = /^[A-Za-z0-9]{6,30}$/; // UTR / UPI transaction ID

// The traveller reports a UPI payment for her registration. The sheet row moves
// Pending -> "Paid – to verify"; Pallavi checks the bank and sets Confirmed herself.
export async function POST(req: NextRequest) {
  const blocked = guardPost(req);
  if (blocked) return blocked;
  if (rateLimited(req, "pay", 5)) return tooMany();
  const body = await readJsonObject(req);
  if (!body) return badRequest("Invalid request payload.");

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const upiRef = typeof body.upiRef === "string" ? body.upiRef.replace(/\s+/g, "") : "";
  if (!REG_ID_RE.test(id)) return badRequest("Unknown registration.");
  if (!isValidPaymentToken(id, body.token)) {
    return NextResponse.json({ error: "This payment link is not valid. Please message Pallavi on WhatsApp." }, { status: 403 });
  }
  if (!UPI_REF_RE.test(upiRef)) {
    return badRequest("Please enter the UPI transaction ID (UTR) shown in your payment app, 6 to 30 letters or numbers.");
  }

  const failure = await forwardToSheet("payment", id, new Date().toISOString(), { upiRef });
  if (failure) return failure;
  return NextResponse.json({ ok: true, id, status: "Paid – to verify" });
}
