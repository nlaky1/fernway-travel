import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import * as reg from "@/app/api/registrations/route";
import * as pay from "@/app/api/registrations/payment/route";
import { TOUR_PACKAGES_LIST } from "@/lib/fernwayTypes";
import { paymentToken } from "@/lib/sheetWebhook";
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
const ID = "FERN-REG-261217-AB2C";

describe("payment flow", () => {
  it("registration returns a payment token bound to its Reg ID", async () => {
    setWebhookEnv();
    mockFetchOk();
    const j = await (
      await reg.POST(post({ fullName: "T", email: "t@example.com", phone: "+910000000000", destination: TOUR_PACKAGES_LIST[0] }))
    ).json();
    expect(j.paymentToken).toBe(paymentToken(j.registration.id));
    expect(j.paymentToken).toHaveLength(32);
  });

  it("forwards a valid payment report to the sheet", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    const res = await pay.POST(post({ id: ID, token: paymentToken(ID), upiRef: "4123 4567 8901" }));
    expect(res.status).toBe(200);
    expect(sentBody(f)).toMatchObject({ kind: "payment", id: ID, upiRef: "412345678901", secret: "test-secret" });
  });

  it("rejects wrong token, other Reg ID, bad UTR and bad ID without calling the sheet", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    expect((await pay.POST(post({ id: ID, token: "x".repeat(32), upiRef: "412345678901" }))).status).toBe(403);
    expect((await pay.POST(post({ id: ID, token: paymentToken("FERN-REG-261217-ZZZZ"), upiRef: "412345678901" }))).status).toBe(403);
    expect((await pay.POST(post({ id: ID, token: paymentToken(ID), upiRef: "=HYPERLINK(1)" }))).status).toBe(400);
    expect((await pay.POST(post({ id: ID, token: paymentToken(ID), upiRef: "123" }))).status).toBe(400);
    expect((await pay.POST(post({ id: "ROW-3", token: "a", upiRef: "412345678901" }))).status).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });

  it("no token can be valid when the secret is unset", async () => {
    expect(paymentToken(ID)).toBeNull();
    expect((await pay.POST(post({ id: ID, token: "", upiRef: "412345678901" }))).status).toBe(403);
  });

  it("502 with WhatsApp fallback when the sheet rejects", async () => {
    setWebhookEnv();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: false, error: "not found" }) }));
    const res = await pay.POST(post({ id: ID, token: paymentToken(ID), upiRef: "412345678901" }));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toMatch(/WhatsApp/);
  });

  it("403 for cross-origin payment posts", async () => {
    setWebhookEnv();
    const r = new NextRequest("http://localhost/api/x", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "https://evil.example" },
      body: JSON.stringify({ id: ID, token: paymentToken(ID), upiRef: "412345678901" }),
    });
    expect((await pay.POST(r)).status).toBe(403);
  });
});
