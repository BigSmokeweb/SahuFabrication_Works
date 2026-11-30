import { afterEach, expect, it, vi } from "vitest";
import { Redis } from "@upstash/redis";
import { POST } from "../../src/app/api/admin/login/route";
import { hashPassword } from "../../src/lib/admin-auth";
const state = vi.hoisted(() => ({ allow: true, cookie: vi.fn() }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ set: state.cookie }),
}));
vi.mock("@upstash/ratelimit", () => ({
  Ratelimit: class {
    static slidingWindow() {
      return {};
    }
    async limit() {
      return { success: state.allow };
    }
  },
}));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  state.cookie.mockClear();
  state.allow = true;
});
function setup() {
  for (const key of [
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "RATE_LIMIT_SALT",
  ])
    vi.stubEnv(key, "test-only");
  vi.stubEnv("SITE_URL", "https://sahu.example");
  vi.stubEnv("ADMIN_EMAIL", "admin@example.com");
  vi.stubEnv("ADMIN_PASSWORD_HASH", hashPassword("dedicated-test-password"));
  vi.stubEnv("VERCEL", "1");
  const set = vi.fn(async () => "OK");
  vi.spyOn(Redis, "fromEnv").mockReturnValue({ set } as unknown as Redis);
  return set;
}
function request(
  password = "dedicated-test-password",
  origin = "https://sahu.example",
) {
  return new Request("https://sahu.example/api/admin/login", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
      "x-vercel-forwarded-for": "203.0.113.9",
    },
    body: JSON.stringify({ email: "admin@example.com", password }),
  });
}
it("only issues a private cookie after verifying the admin password", async () => {
  const set = setup();
  expect((await POST(request("incorrect"))).status).toBe(401);
  expect(set).not.toHaveBeenCalled();
  expect(state.cookie).not.toHaveBeenCalled();
  expect((await POST(request())).status).toBe(200);
  expect(state.cookie).toHaveBeenCalledWith(
    "sahu_admin_session",
    expect.stringMatching(/^[a-f0-9]{64}$/),
    expect.objectContaining({
      httpOnly: true,
      sameSite: "strict",
      maxAge: 28800,
      path: "/",
    }),
  );
});
it("blocks cross-origin and rate-limited logins without issuing sessions", async () => {
  const set = setup();
  expect(
    (await POST(request(undefined, "https://attacker.example"))).status,
  ).toBe(403);
  state.allow = false;
  expect((await POST(request())).status).toBe(429);
  expect(set).not.toHaveBeenCalled();
  expect(state.cookie).not.toHaveBeenCalled();
});
