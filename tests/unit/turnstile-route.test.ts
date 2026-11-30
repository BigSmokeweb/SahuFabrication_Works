import { afterEach, expect, it, vi } from "vitest";
vi.mock("@/lib/enquiry-handler", async () => import("../../src/lib/enquiry-handler"));
import { POST } from "../../src/app/api/enquiry/route";
import { isEnquiryDeliveryConfigured } from "../../src/lib/enquiry-config";

const requiredKeys = [
  "RESEND_API_KEY",
  "ENQUIRY_TO_EMAIL",
  "ENQUIRY_FROM_EMAIL",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "RATE_LIMIT_SALT",
  "SITE_URL",
  "TURNSTILE_SECRET_KEY",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
];
function configure() {
  requiredKeys.forEach((key) => vi.stubEnv(key, "test-only-value"));
  vi.stubEnv("SITE_URL", "https://sahu.example");
  vi.stubEnv("VERCEL", "1");
  vi.stubEnv("ADMIN_EMAIL", "admin@example.com");
  vi.stubEnv("ADMIN_PASSWORD_HASH", "a".repeat(32) + ":" + "b".repeat(128));
  vi.stubEnv("ENQUIRY_RETENTION_DAYS", "180");
}
function request() {
  return new Request("https://sahu.example/api/enquiry", {
    method: "POST",
    headers: {
      Origin: "https://sahu.example",
      "Content-Type": "application/json",
      "Idempotency-Key": "12345678-1234-4123-8123-123456789012",
      "x-vercel-forwarded-for": "203.0.113.9",
    },
    body: JSON.stringify({
      name: "Asha Patil",
      phone: "9876543210",
      email: "",
      service: "Rolling Shutters",
      message: "A shutter for my shop entrance.",
      website: "",
      consent: true,
      turnstileToken: "test-challenge-token",
    }),
  });
}
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it.each(["rejected", "invalid-response", "http-error", "timeout"])(
  "fails closed at the actual route for %s",
  async (failure) => {
    configure();
    vi.spyOn(console, "error").mockImplementation(() => {});
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const fetchMock = vi.fn(async () => {
      if (failure === "timeout")
        throw new DOMException("Timed out", "TimeoutError");
      return Response.json(
        failure === "invalid-response"
          ? { success: "true" }
          : { success: false },
        { status: failure === "http-error" ? 500 : 200 },
      );
    });
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(request());
    expect(response.status).toBe(400);
    expect(timeout).toHaveBeenCalledWith(3000);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(url).toBe(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    );
    expect(options.method).toBe("POST");
    const body = options.body as URLSearchParams;
    expect(body.get("secret")).toBe("test-only-value");
    expect(body.get("response")).toBe("test-challenge-token");
    expect(body.get("remoteip")).toBe("203.0.113.9");
    expect(console.error).toHaveBeenCalledWith(
      JSON.stringify({ event: "enquiry_human_check_failed" }),
    );
  },
);
it.each(["TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY"])(
  "keeps client and route unavailable without %s",
  async (key) => {
    configure();
    vi.stubEnv(key, "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(isEnquiryDeliveryConfigured()).toBe(false);
    expect((await POST(request())).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  },
);
