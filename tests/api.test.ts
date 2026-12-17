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
  it("GET: 401 without/wrong passcode, 200 with sheetUrl and no personal data", async () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    expect((await mod.GET(withAuth("GET"))).status).toBe(401);
    expect((await mod.GET(withAuth("GET", "nope-nope"))).status).toBe(401);
    let res = await mod.GET(withAuth("GET", "test-pass"));
    expect(res.status).toBe(200);
    let j = await res.json();
    expect(j.sheetUrl).toBeNull();
    expect(j[key]).toEqual([]);
    process.env.ADMIN_SHEET_URL = "https://sheet.test/abc";
    j = await (await mod.GET(withAuth("GET", "test-pass"))).json();
    expect(j.sheetUrl).toBe("https://sheet.test/abc");
    expect(Object.keys(j).sort()).toEqual([key, "sheetUrl"].sort());
  });

  it("PATCH: 401 without header, 410 with correct passcode", async () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    expect((await mod.PATCH(withAuth("PATCH"))).status).toBe(401);
    expect((await mod.PATCH(withAuth("PATCH", "test-pass"))).status).toBe(410);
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
