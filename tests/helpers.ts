import { vi } from "vitest";

const KEYS = ["SHEET_WEBHOOK_URL", "SHEET_WEBHOOK_SECRET", "ADMIN_PASSCODE", "ADMIN_SHEET_URL"] as const;
const saved: Record<string, string | undefined> = {};

export function saveEnv() {
  for (const k of KEYS) {
    saved[k] = process.env[k];
    delete process.env[k];
  }
}
export function restoreEnv() {
  for (const k of KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
}
export function setWebhookEnv() {
  process.env.SHEET_WEBHOOK_URL = "https://example.test/webhook";
  process.env.SHEET_WEBHOOK_SECRET = "test-secret";
}
export function mockFetchOk() {
  const f = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true }) });
  vi.stubGlobal("fetch", f);
  return f;
}
export function sentBody(f: ReturnType<typeof vi.fn>) {
  return JSON.parse(f.mock.calls[0][1].body);
}
