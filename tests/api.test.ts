import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import * as reg from "@/app/api/registrations/route";
import * as contact from "@/app/api/contact/route";
import { TOUR_PACKAGES_LIST } from "@/lib/fernwayTypes";
import { TRIPS } from "@/lib/tripsData";
import { resetRateLimits } from "@/lib/security";
import { mockFetchOk, restoreEnv, saveEnv, sentBody, setWebhookEnv } from "./helpers";

beforeEach(() => {
  saveEnv();
  resetRateLimits();
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(restoreEnv);

const post = (body: unknown) =>
  new NextRequest("http://localhost/api/x", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
const withAuth = (method: string, pass?: string) =>
  new NextRequest("http://localhost/api/x", {
    method,
    headers: pass === undefined ? {} : { "x-admin-passcode": pass },
  });

const regBody = (destination: string) => ({
  fullName: "Test User",
  email: "test@example.com",
  phone: "+910000000000",
  destination,
});

describe("POST /api/registrations", () => {
  it.each(["fullName", "email", "phone", "destination"])("400 when %s missing", async (k) => {
    setWebhookEnv();
    const f = mockFetchOk();
    const b: Record<string, string> = regBody(TOUR_PACKAGES_LIST[0]);
    delete b[k];
    const res = await reg.POST(post(b));
    expect(res.status).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });

  it("201 for Pachmarhi with price note and forwards correct body", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    const res = await reg.POST(post(regBody(TOUR_PACKAGES_LIST[0])));
    expect(res.status).toBe(201);
    const j = await res.json();
    expect(j.ok).toBe(true);
    expect(j.registration.id).toMatch(/^FERN-REG-\d{6}-[A-Z0-9]{4}$/);
    expect(j.priceNote).toBe("₹13,499 per woman · double-sharing accommodation");
    const sent = sentBody(f);
    expect(sent.kind).toBe("registration");
    expect(sent.source).toBe("website-register");
    expect(sent.secret).toBe("test-secret");
  });

  it("201 for Gandhi Sagar with null price note", async () => {
    setWebhookEnv();
    mockFetchOk();
    const res = await reg.POST(post(regBody(TOUR_PACKAGES_LIST[1])));
    expect(res.status).toBe(201);
    expect((await res.json()).priceNote).toBeNull();
  });

  it("503 when env unset, 502 when webhook fails", async () => {
    mockFetchOk();
    expect((await reg.POST(post(regBody(TOUR_PACKAGES_LIST[0])))).status).toBe(503);
    setWebhookEnv();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }));
    expect((await reg.POST(post(regBody(TOUR_PACKAGES_LIST[0])))).status).toBe(502);
  });
});

describe.each([
  ["registrations", reg, "registrations"],
  ["contact", contact, "contacts"],
] as const)("admin auth on %s", (_n, mod, key) => {
  const sheetRows =
    key === "registrations"
      ? [
          { _row: 2, "Reg ID": "FERN-REG-261217-AAAA", "Full name": "Asha", Trip: "Pachmarhi", "Payment status": "Paid – to verify", Consent: "Yes" },
          { _row: 3, "Reg ID": "", "Full name": "Manual Row", Trip: "Pachmarhi", "Payment status": "weird" },
        ]
      : [{ _row: 2, ID: "FERN-MSG-261217-BBBB", Name: "Neha", Source: "website-query-modal", Status: "Replied" }];

  it("GET: 401 without/wrong passcode; 200 reads rows from the sheet", async () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    expect((await mod.GET(withAuth("GET"))).status).toBe(401);
    expect((await mod.GET(withAuth("GET", "nope-nope"))).status).toBe(401);
    setWebhookEnv();
    process.env.ADMIN_SHEET_URL = "https://sheet.test/abc";
    const f = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true, rows: sheetRows }) });
    vi.stubGlobal("fetch", f);
    const res = await mod.GET(withAuth("GET", "test-pass"));
    expect(res.status).toBe(200);
    const j = await res.json();
    expect(j.sheetUrl).toBe("https://sheet.test/abc");
    expect(sentBody(f)).toMatchObject({ kind: "list", which: key, secret: "test-secret" });
    const items = j[key];
    expect(items).toHaveLength(sheetRows.length);
    if (key === "registrations") {
      // newest (last sheet row) first; blank Reg ID -> ROW-n, not editable; unknown status -> Pending
      expect(items[0]).toMatchObject({ id: "ROW-3", editable: false, status: "Pending" });
      expect(items[1]).toMatchObject({ id: "FERN-REG-261217-AAAA", editable: true, status: "Paid – to verify", agreedSafetyCharter: true });
    } else {
      expect(items[0]).toMatchObject({ id: "FERN-MSG-261217-BBBB", source: "website-query-modal", status: "Replied" });
    }
  });

  it("GET: 502 with sheet link when the sheet cannot be read", async () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    setWebhookEnv();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    const res = await mod.GET(withAuth("GET", "test-pass"));
    expect(res.status).toBe(502);
    expect((await res.json())[key]).toEqual([]);
  });

  const patch = (body: unknown, pass = "test-pass") =>
    new NextRequest("http://localhost/api/x", {
      method: "PATCH",
      headers: { "content-type": "application/json", "x-admin-passcode": pass },
      body: JSON.stringify(body),
    });
  const goodStatus = key === "registrations" ? "Confirmed" : "Closed";

  it("PATCH: 401 without passcode; validates id and status; writes to the sheet", async () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    setWebhookEnv();
    expect((await mod.PATCH(withAuth("PATCH"))).status).toBe(401);
    const f = mockFetchOk();
    expect((await mod.PATCH(patch({ id: "ROW-3", status: goodStatus }))).status).toBe(400);
    expect((await mod.PATCH(patch({ id: "FERN-X-1", status: "Hacked" }))).status).toBe(400);
    expect((await mod.PATCH(patch({ id: "=IMPORTXML()", status: goodStatus }))).status).toBe(400);
    expect(f).not.toHaveBeenCalled();
    const res = await mod.PATCH(patch({ id: "FERN-X-1", status: goodStatus }));
    expect(res.status).toBe(200);
    expect(sentBody(f)).toMatchObject({ kind: "setStatus", which: key, id: "FERN-X-1", status: goodStatus });
  });

  it("PATCH: 404 when the sheet has no such ID, 502 when the sheet fails", async () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    setWebhookEnv();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: false, error: "not found" }) }));
    expect((await mod.PATCH(patch({ id: "FERN-X-1", status: goodStatus }))).status).toBe(404);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect((await mod.PATCH(patch({ id: "FERN-X-1", status: goodStatus }))).status).toBe(502);
  });
});

describe("POST /api/contact", () => {
  it.each(["name", "email", "message"])("400 when %s missing", async (k) => {
    setWebhookEnv();
    const f = mockFetchOk();
    const b: Record<string, string> = { name: "A", email: "a@example.com", message: "hi" };
    delete b[k];
    expect((await contact.POST(post(b))).status).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });

  it("201 with kind contact and source detection", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    const base = { name: "A", email: "a@example.com", message: "hi" };
    const res = await contact.POST(post(base));
    expect(res.status).toBe(201);
    expect((await res.json()).contact.id).toMatch(/^FERN-MSG-\d{6}-[A-Z0-9]{4}$/);
    expect(sentBody(f).kind).toBe("contact");
    expect(sentBody(f).source).toBe("website-contact");
    f.mockClear();
    await contact.POST(post({ ...base, source: "website-query-modal" }));
    expect(sentBody(f).source).toBe("website-query-modal");
  });
});

describe("tripsData", () => {
  it("only Pachmarhi exposes a priceNote", () => {
    const withPrice = TRIPS.filter((t) => t.priceNote);
    expect(withPrice.map((t) => t.destination)).toEqual([expect.stringContaining("Pachmarhi")]);
    expect(JSON.stringify(TRIPS.filter((t) => !t.priceNote))).not.toMatch(/₹|\bINR\b|Rs\.?\s?\d/);
  });
});

describe("security hardening", () => {
  const raw = (body: string, headers: Record<string, string>) =>
    new NextRequest("http://localhost/api/x", { method: "POST", headers, body });
  const json = { "content-type": "application/json" };
  const good = { name: "A", email: "a@example.com", message: "hi" };

  it("415 for non-JSON content type", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    const res = await contact.POST(raw(JSON.stringify(good), { "content-type": "text/plain" }));
    expect(res.status).toBe(415);
    expect(f).not.toHaveBeenCalled();
  });
  it("403 for cross-origin POST, allows fernway.in", async () => {
    setWebhookEnv();
    mockFetchOk();
    const bad = await contact.POST(raw(JSON.stringify(good), { ...json, origin: "https://evil.example" }));
    expect(bad.status).toBe(403);
    const ok = await contact.POST(raw(JSON.stringify(good), { ...json, origin: "https://www.fernway.in" }));
    expect(ok.status).toBe(201);
  });
  it("400 on bad email, bad phone, unknown destination, overlong fields", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    const b = regBody(TOUR_PACKAGES_LIST[0]);
    for (const patch of [
      { email: "nope" },
      { phone: "abc" },
      { destination: "Atlantis" },
      { fullName: "x".repeat(101) },
      { dietaryOrNotes: "x".repeat(1001) },
      { fullName: { $ne: 1 } },
    ]) {
      resetRateLimits();
      expect((await reg.POST(post({ ...b, ...patch }))).status).toBe(400);
    }
    resetRateLimits();
    expect((await contact.POST(post({ ...good, message: "x".repeat(2001) }))).status).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });
  it("413/400 for oversized body", async () => {
    const res = await contact.POST(raw(JSON.stringify({ ...good, junk: "x".repeat(20000) }), json));
    expect([400, 413]).toContain(res.status);
  });
  it("ignores unknown fields (no mass assignment)", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    await reg.POST(post({ ...regBody(TOUR_PACKAGES_LIST[0]), status: "Confirmed", id: "X", isAdmin: true }));
    const sent = sentBody(f);
    expect(sent.status).toBeUndefined();
    expect(sent.isAdmin).toBeUndefined();
    expect(sent.id).toMatch(/^FERN-REG-/);
  });
  it("429 after 5 POSTs per IP on lead routes", async () => {
    setWebhookEnv();
    mockFetchOk();
    const req = () =>
      new NextRequest("http://localhost/api/x", {
        method: "POST",
        headers: { ...json, "x-forwarded-for": "9.9.9.9" },
        body: JSON.stringify(good),
      });
    for (let i = 0; i < 5; i++) expect((await contact.POST(req())).status).toBe(201);
    expect((await contact.POST(req())).status).toBe(429);
  });
  it("admin auth is rate limited to 5/min per IP", async () => {
    process.env.ADMIN_PASSCODE = "right";
    const auth = await import("@/app/api/admin/auth/route");
    const req = () =>
      new NextRequest("http://localhost/api/admin/auth", {
        method: "POST",
        headers: { ...json, "x-forwarded-for": "8.8.8.8" },
        body: JSON.stringify({ passcode: "wrong" }),
      });
    for (let i = 0; i < 5; i++) expect((await auth.POST(req())).status).toBe(401);
    expect((await auth.POST(req())).status).toBe(429);
  });
});
