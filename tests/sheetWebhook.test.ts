import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { forwardToSheet, isAdmin, makeId } from "@/lib/sheetWebhook";
import { mockFetchOk, restoreEnv, saveEnv, sentBody, setWebhookEnv } from "./helpers";

beforeEach(saveEnv);
afterEach(restoreEnv);

const reqWith = (pass?: string) =>
  new NextRequest("http://localhost/api/x", { headers: pass === undefined ? {} : { "x-admin-passcode": pass } });

describe("forwardToSheet", () => {
  it("returns 503 with WhatsApp message and no fetch when env missing", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const f = mockFetchOk();
    let res = await forwardToSheet("contact", "ID", "now", {});
    expect(res!.status).toBe(503);
    expect((await res!.json()).error).toContain("+91 79999 19170");
    process.env.SHEET_WEBHOOK_URL = "https://example.test/webhook"; // secret still missing
    res = await forwardToSheet("contact", "ID", "now", {});
    expect(res!.status).toBe(503);
    expect(f).not.toHaveBeenCalled();
  });

  it("succeeds and posts the expected request", async () => {
    setWebhookEnv();
    const f = mockFetchOk();
    const res = await forwardToSheet("registration", "FERN-REG-1", "2026-01-01T00:00:00Z", { fullName: "A" });
    expect(res).toBeNull();
    expect(f).toHaveBeenCalledTimes(1);
    const [url, init] = f.mock.calls[0];
    expect(url).toBe("https://example.test/webhook");
    expect(init.method).toBe("POST");
    expect(init.headers["Content-Type"]).toBe("text/plain;charset=utf-8");
    expect(init.redirect).toBe("follow");
    expect(sentBody(f)).toEqual({
      secret: "test-secret",
      kind: "registration",
      id: "FERN-REG-1",
      createdAt: "2026-01-01T00:00:00Z",
      fullName: "A",
    });
  });

  it.each([
    ["ok:false", { ok: true, status: 200, json: async () => ({ ok: false, error: "bad" }) }],
    ["http 500", { ok: false, status: 500, json: async () => ({ ok: true }) }],
    ["unparseable", { ok: true, status: 200, json: async () => { throw new Error("x"); } }],
  ])("returns 502 on %s", async (_n, resp) => {
    setWebhookEnv();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(resp));
    const res = await forwardToSheet("contact", "ID", "now", {});
    expect(res!.status).toBe(502);
    expect((await res!.json()).error).toContain("+91 79999 19170");
  });

  it("returns 502 when fetch throws", async () => {
    setWebhookEnv();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));
    const res = await forwardToSheet("contact", "ID", "now", {});
    expect(res!.status).toBe(502);
  });

  it("returns 502 on timeout abort", async () => {
    setWebhookEnv();
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal(
      "fetch",
      vi.fn((_u: string, init: RequestInit) =>
        new Promise((_res, rej) => {
          init.signal!.addEventListener("abort", () => rej(Object.assign(new Error("aborted"), { name: "AbortError" })));
        })
      )
    );
    const p = forwardToSheet("contact", "ID", "now", {});
    await vi.advanceTimersByTimeAsync(8001);
    const res = await p;
    expect(res!.status).toBe(502);
  });

  it("never logs personal data", async () => {
    setWebhookEnv();
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fields = { phone: "+919876501234", email: "secret.person@example.com" };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({ ok: false, error: "x" }) })
    );
    await forwardToSheet("contact", "ID", "now", fields);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error(`boom ${fields.phone}`)));
    await forwardToSheet("contact", "ID", "now", fields);
    const logged = JSON.stringify([...err.mock.calls, ...log.mock.calls, ...warn.mock.calls]);
    expect(logged).not.toContain(fields.phone);
    expect(logged).not.toContain(fields.email);
    expect(logged).not.toContain("test-secret");
  });
});

describe("makeId", () => {
  it("matches the formats and is unique in practice", () => {
    const ids = new Set<string>();
    for (let i = 0; i < 200; i++) {
      const r = makeId("REG");
      expect(r).toMatch(/^FERN-REG-\d{6}-[A-Z0-9]{4}$/);
      ids.add(r);
    }
    expect(makeId("MSG")).toMatch(/^FERN-MSG-\d{6}-[A-Z0-9]{4}$/);
    expect(ids.size).toBeGreaterThanOrEqual(199);
  });
});

describe("isAdmin", () => {
  it("accepts only the exact passcode", () => {
    process.env.ADMIN_PASSCODE = "test-pass";
    expect(isAdmin(reqWith("test-pass"))).toBe(true);
    expect(isAdmin(reqWith("wrong-pas"))).toBe(false);
    expect(isAdmin(reqWith("test-pass-longer"))).toBe(false);
    expect(isAdmin(reqWith("x"))).toBe(false);
    expect(isAdmin(reqWith())).toBe(false);
  });
  it("never authorises when ADMIN_PASSCODE is unset", () => {
    expect(isAdmin(reqWith(""))).toBe(false);
    expect(isAdmin(reqWith("anything"))).toBe(false);
    expect(isAdmin(reqWith())).toBe(false);
  });
});
