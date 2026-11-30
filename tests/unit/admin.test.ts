import { afterEach, expect, it, vi } from "vitest";
import { Redis } from "@upstash/redis";
import {
  hashPassword,
  verifyPassword,
  sessionKey,
  validAdminOrigin,
  isAdminAuthenticated,
  createAdminSession,
  destroyAdminSession,
  digest,
} from "../../src/lib/admin-auth";
import { isAdminConfigured, retentionDays } from "../../src/lib/admin-config";
import {
  enquiryUpdateSchema,
  saveEnquiry,
  updateEnquiry,
} from "../../src/lib/enquiry-store";
import { GET, PATCH } from "../../src/app/api/admin/enquiries/route";
import { readBoundedJson } from "../../src/lib/request-json";

const cookieState = vi.hoisted(() => ({
  token: undefined as string | undefined,
}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => (cookieState.token ? { value: cookieState.token } : undefined),
  }),
}));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  cookieState.token = undefined;
});
function configureAdmin() {
  for (const key of [
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "RATE_LIMIT_SALT",
  ])
    vi.stubEnv(key, "test-only");
  vi.stubEnv("ADMIN_EMAIL", "admin@example.com");
  vi.stubEnv("ADMIN_PASSWORD_HASH", "a".repeat(32) + ":" + "b".repeat(128));
  vi.stubEnv("SITE_URL", "https://sahu.example");
}
it("uses revocable server-side sessions and invalidates them on credential rotation", async () => {
  configureAdmin();
  const sessions = new Map<string, unknown>();
  const set = vi.fn(async (key: string, value: unknown) => {
    sessions.set(key, value);
  });
  const get = vi.fn(async (key: string) => sessions.get(key));
  const del = vi.fn(async (key: string) => sessions.delete(key));
  vi.spyOn(Redis, "fromEnv").mockReturnValue({
    set,
    get,
    del,
  } as unknown as Redis);
  const token = await createAdminSession();
  expect(token).toMatch(/^[a-f0-9]{64}$/);
  expect(set).toHaveBeenCalledWith(sessionKey(token), expect.any(String), {
    ex: 28800,
  });
  cookieState.token = token;
  expect(await isAdminAuthenticated()).toBe(true);
  vi.stubEnv("ADMIN_EMAIL", "changed@example.com");
  expect(await isAdminAuthenticated()).toBe(false);
  vi.stubEnv("ADMIN_EMAIL", "admin@example.com");
  await destroyAdminSession();
  expect(await isAdminAuthenticated()).toBe(false);
});
it("authenticated updates reject CSRF and preserve concurrent-change conflicts", async () => {
  configureAdmin();
  cookieState.token = "a".repeat(64);
  const get = vi.fn(async () =>
    digest(`${process.env.ADMIN_EMAIL}:${process.env.ADMIN_PASSWORD_HASH}`),
  );
  const evaluate = vi.fn(async () => -1);
  vi.spyOn(Redis, "fromEnv").mockReturnValue({
    get,
    eval: evaluate,
  } as unknown as Redis);
  const update = (origin: string) =>
    new Request("https://sahu.example/api/admin/enquiries", {
      method: "PATCH",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify({
        id: "12345678-1234-4123-8123-123456789012",
        note: "Private note",
        status: "Contacted",
        version: 0,
      }),
    });
  expect((await PATCH(update("https://attacker.example"))).status).toBe(403);
  expect(evaluate).not.toHaveBeenCalled();
  expect((await PATCH(update("https://sahu.example"))).status).toBe(409);
  evaluate.mockResolvedValue(0);
  expect((await PATCH(update("https://sahu.example"))).status).toBe(404);
});
it("verifies salted passwords, rejects malformed hashes and incorrect passwords", () => {
  const hash = hashPassword("test-password-for-admin-only");
  expect(hash).not.toContain("test-password");
  expect(verifyPassword("test-password-for-admin-only", hash)).toBe(true);
  expect(verifyPassword("wrong-password", hash)).toBe(false);
  expect(verifyPassword("x".repeat(257), hash)).toBe(false);
  expect(verifyPassword("anything", "broken:hash")).toBe(false);
  expect(hashPassword("test-password-for-admin-only")).not.toBe(hash);
  expect(sessionKey("raw-cookie-value")).not.toContain("raw-cookie-value");
});
it("fails closed without configured admin access, session or retention", async () => {
  vi.stubEnv("ADMIN_PASSWORD_HASH", "");
  vi.stubEnv("ENQUIRY_RETENTION_DAYS", "");
  expect(isAdminConfigured()).toBe(false);
  expect(await isAdminAuthenticated()).toBe(false);
  expect(retentionDays()).toBeNull();
  for (const value of ["0", "731", "1.5", "abc"]) {
    vi.stubEnv("ENQUIRY_RETENTION_DAYS", value);
    expect(retentionDays()).toBeNull();
  }
  vi.stubEnv("ENQUIRY_RETENTION_DAYS", "180");
  expect(retentionDays()).toBe(180);
});
it("protects both read and write endpoints before touching storage", async () => {
  vi.stubEnv("ADMIN_PASSWORD_HASH", "");
  const redis = vi.spyOn(Redis, "fromEnv");
  const response = await GET(
    new Request("https://example.com/api/admin/enquiries"),
  );
  expect(response.status).toBe(401);
  expect(response.headers.get("Cache-Control")).toContain("no-store");
  expect(response.headers.get("X-Robots-Tag")).toContain("noindex");
  expect(
    (
      await PATCH(
        new Request("https://example.com/api/admin/enquiries", {
          method: "PATCH",
        }),
      )
    ).status,
  ).toBe(401);
  expect(redis).not.toHaveBeenCalled();
});
it("checks exact origin, not arbitrary sibling or suffix domains", () => {
  vi.stubEnv("SITE_URL", "https://sahu.example/");
  for (const origin of [
    "https://evil.example",
    "https://sahu.example.evil.com",
    "null",
    "",
  ])
    expect(
      validAdminOrigin(
        new Request("https://sahu.example", { headers: { Origin: origin } }),
      ),
    ).toBe(false);
  expect(
    validAdminOrigin(
      new Request("https://sahu.example", {
        headers: { Origin: "https://sahu.example" },
      }),
    ),
  ).toBe(true);
});
it("only permits bounded notes, known statuses and explicit version checks", () => {
  expect(
    enquiryUpdateSchema.safeParse({
      status: "Contacted",
      note: "Visit arranged",
      version: 0,
    }).success,
  ).toBe(true);
  for (const data of [
    { status: "Injected", note: "", version: 0 },
    { status: "New", note: "x".repeat(4001), version: 0 },
    { status: "New", note: "" },
    { status: "New", note: "", version: 0, phone: "replacement" },
  ])
    expect(enquiryUpdateSchema.safeParse(data).success).toBe(false);
});
it("bounds actual streamed request bytes without trusting content-length", async () => {
  await expect(
    readBoundedJson(
      new Request("https://sahu.example", {
        method: "POST",
        body: JSON.stringify({ text: "x".repeat(100) }),
      }),
      50,
    ),
  ).rejects.toThrow();
  await expect(
    readBoundedJson(
      new Request("https://sahu.example", {
        method: "POST",
        body: '{"ok":true}',
      }),
      50,
    ),
  ).resolves.toEqual({ ok: true });
});
it("saves only contact details and enforces 180-day expiry without persisting challenge tokens", async () => {
  vi.stubEnv("ENQUIRY_RETENTION_DAYS", "180");
  const evaluate = vi.fn(async () => 1);
  vi.spyOn(Redis, "fromEnv").mockReturnValue({
    eval: evaluate,
  } as unknown as Redis);
  expect(
    await saveEnquiry(
      {
        name: "Asha Patil",
        phone: "9876543210",
        email: "",
        service: "Rolling Shutters",
        message: "A shutter for my shop.",
        consent: true,
        website: "",
        turnstileToken: "private-challenge",
      },
      "12345678-1234-4123-8123-123456789012",
    ),
  ).toBe(true);
  const args = evaluate.mock.calls[0] as unknown as [
    string,
    string[],
    (string | number)[],
  ];
  const record = JSON.parse(args[2][0] as string);
  expect(record.status).toBe("New");
  expect(record).not.toHaveProperty("turnstileToken");
  expect(record).not.toHaveProperty("website");
  expect(args[2][1]).toBe(180 * 86400);
  expect(
    new Date(record.expiresAt).getTime() - new Date(record.createdAt).getTime(),
  ).toBe(180 * 86400000);
});
it("preserves missing-record and version-conflict results for the admin API", async () => {
  const evaluate = vi.fn(async () => -1);
  vi.spyOn(Redis, "fromEnv").mockReturnValue({
    eval: evaluate,
  } as unknown as Redis);
  expect(
    await updateEnquiry("id", { note: "", status: "New", version: 0 }),
  ).toBe(-1);
  evaluate.mockResolvedValue(0);
  expect(
    await updateEnquiry("id", { note: "", status: "New", version: 0 }),
  ).toBe(0);
});
