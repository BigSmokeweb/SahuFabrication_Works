import { describe, it, expect, vi } from "vitest";
import { enquirySchema, formatEnquiry } from "../../src/lib/enquiry-schema";
import { createEnquiryHandler } from "../../src/lib/enquiry-handler";
const valid = {
  name: "Asha Patil",
  phone: "9876543210",
  email: "",
  service: "Rolling Shutters",
  message: "A new shutter for my shop opening.",
  consent: true,
  website: "",
};
const headers = {
  "Content-Type": "application/json",
  Origin: "https://sahu.example",
  "Idempotency-Key": "12345678-1234-4123-8123-123456789012",
};
const request = (body: unknown = valid, extra: Record<string, string> = {}) =>
  new Request("https://sahu.example/api/enquiry", {
    method: "POST",
    headers: { ...headers, ...extra },
    body: JSON.stringify(body),
  });
function setup() {
  const deps = {
    configured: () => true,
    allowedOrigin: (s: string) => s === "https://sahu.example",
    limit: vi.fn(async () => true),
    send: vi.fn(async () => true),
  };
  return { deps, handler: createEnquiryHandler(deps) };
}
describe("Enquiry validation", () => {
  it("accepts valid Indian mobile and multilingual names", () => {
    expect(
      enquirySchema.safeParse({
        ...valid,
        name: "आशा पाटील",
        phone: "+919876543210",
      }).success,
    ).toBe(true);
  });
  it.each([
    { name: "<script>alert(1)</script>" },
    { phone: "123" },
    { email: "a\r\nBcc:test@example.org" },
    { message: "x".repeat(2001) },
    { consent: false },
    { service: "Injected service" },
    { website: "spam" },
    { unexpected: "injected" },
  ])("rejects invalid values %j", (change) =>
    expect(enquirySchema.safeParse({ ...valid, ...change }).success).toBe(
      false,
    ),
  );
});
describe("Request integrity and delivery", () => {
  it("saves to the inbox before notifying and confirms receipt even if email fails", async () => {
    const { deps } = setup();
    const order: string[] = [];
    const save = vi.fn(async () => { order.push("save"); return true; });
    deps.send.mockImplementation(async () => { order.push("email"); return false; });
    const response = await createEnquiryHandler({ ...deps, save })(request());
    expect(response.status).toBe(200);
    expect((await response.json()).message).toContain("received");
    expect(order).toEqual(["save", "email"]);
  });
  it("never confirms or emails an enquiry that could not be saved", async () => {
    const { deps } = setup();
    const response = await createEnquiryHandler({ ...deps, save: async () => false })(request());
    expect(response.status).toBe(503);
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("a thrown email error does not lose an already stored enquiry", async () => {
    const { deps } = setup();
    deps.send.mockRejectedValue(new Error("provider unavailable"));
    expect((await createEnquiryHandler({ ...deps, save: async () => true })(request())).status).toBe(200);
  });
  it("rejects a cross-origin request before email", async () => {
    const { handler, deps } = setup();
    expect(
      (await handler(request(valid, { Origin: "https://attacker.example" })))
        .status,
    ).toBe(403);
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("rejects missing origin", async () => {
    const { handler } = setup();
    expect((await handler(request(valid, { Origin: "" }))).status).toBe(403);
  });
  it("rejects an unexpected content type", async () => {
    const { handler } = setup();
    expect(
      (await handler(request(valid, { "Content-Type": "text/plain" }))).status,
    ).toBe(415);
  });
  it("bounds actual body size even without content length", async () => {
    const { handler } = setup();
    expect(
      (await handler(request({ ...valid, message: "x".repeat(13000) }))).status,
    ).toBe(413);
  });
  it("bounds declared request size", async () => {
    const { handler } = setup();
    expect(
      (await handler(request(valid, { "Content-Length": "13000" }))).status,
    ).toBe(413);
  });
  it("rejects malformed JSON", async () => {
    const { handler } = setup();
    expect(
      (
        await handler(
          new Request("https://sahu.example/api/enquiry", {
            method: "POST",
            headers,
            body: "{",
          }),
        )
      ).status,
    ).toBe(400);
  });
  it("rejects filled honeypot visibly and never emails it", async () => {
    const { handler, deps } = setup();
    const result = await handler(request({ ...valid, website: "http://spam" }));
    expect(result.status).toBe(400);
    expect(result.headers.get("Content-Security-Policy")).toBe(
      "default-src 'none'; frame-ancestors 'none'",
    );
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("rejects idempotency keys that are not hexadecimal UUID v4", async () => {
    const { handler, deps } = setup();
    expect(
      (
        await handler(
          request(valid, {
            "Idempotency-Key": "zzzzzzzz-zzzz-4zzz-8zzz-zzzzzzzzzzzz",
          }),
        )
      ).status,
    ).toBe(400);
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("validates on server and never sends invalid data", async () => {
    const { handler, deps } = setup();
    expect((await handler(request({ ...valid, consent: false }))).status).toBe(
      400,
    );
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("requires a valid idempotency key", async () => {
    const { handler } = setup();
    expect(
      (await handler(request(valid, { "Idempotency-Key": "bad" }))).status,
    ).toBe(400);
  });
  it("fails closed without delivery configuration", async () => {
    const { deps } = setup();
    deps.configured = () => false;
    expect((await createEnquiryHandler(deps)(request())).status).toBe(503);
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("enforces rate limits before sending email", async () => {
    const { handler, deps } = setup();
    deps.limit.mockResolvedValue(false);
    const result = await handler(request());
    expect(result.status).toBe(429);
    expect(result.headers.get("Retry-After")).toBe("600");
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("fails closed if shared rate limiter is unavailable", async () => {
    const { handler, deps } = setup();
    deps.limit.mockRejectedValue(new Error("private internal detail"));
    const r = await handler(request());
    expect(r.status).toBe(503);
    expect(await r.text()).not.toContain("private internal detail");
    expect(deps.send).not.toHaveBeenCalled();
  });
  it("reports email failure accurately", async () => {
    const { handler, deps } = setup();
    deps.send.mockResolvedValue(false);
    expect((await handler(request())).status).toBe(502);
  });
  it("only confirms acceptance when provider accepts email", async () => {
    const { handler, deps } = setup();
    expect((await handler(request())).status).toBe(200);
    expect(deps.send).toHaveBeenCalledWith(valid, headers["Idempotency-Key"]);
  });
});


describe("Turnstile validation and handler ordering", () => {
  it("accepts optional bounded string tokens and excludes them from email", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, turnstileToken: "x".repeat(2048) }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, turnstileToken: "x".repeat(2049) }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, turnstileToken: 123 }).success).toBe(false);
    expect(formatEnquiry(enquirySchema.parse({ ...valid, turnstileToken: "secret-challenge-token" }))).not.toContain("secret-challenge-token");
  });
  it.each(["missing", "rejected", "throws", "timeout"])("fails closed for %s challenges before consuming quotas", async (failure) => {
    const { deps } = setup();
    const verifyHuman = vi.fn(async () => {
      if (failure === "throws") throw new Error("verification unavailable");
      if (failure === "timeout") throw new DOMException("Timed out", "TimeoutError");
      return false;
    });
    const handler = createEnquiryHandler({ ...deps, verifyHuman });
    const result = await handler(request({ ...valid, ...(failure === "missing" ? {} : { turnstileToken: "challenge" }) }));
    expect(result.status).toBe(400);
    expect(await result.json()).toEqual({ message: "Please complete the security check and try again." });
    expect(deps.limit).not.toHaveBeenCalled();
    expect(deps.send).not.toHaveBeenCalled();
    if (failure === "missing") expect(verifyHuman).not.toHaveBeenCalled();
  });
  it("verifies before rate limiting and sending, forwarding only the trusted IP", async () => {
    const { deps } = setup();
    const order: string[] = [];
    const verifyHuman = vi.fn(async () => { order.push("verify"); return true; });
    deps.limit.mockImplementation(async () => { order.push("limit"); return true; });
    deps.send.mockImplementation(async () => { order.push("send"); return true; });
    const handler = createEnquiryHandler({ ...deps, verifyHuman });
    expect((await handler(request({ ...valid, turnstileToken: "challenge" }, {
      "x-vercel-forwarded-for": "203.0.113.9, 203.0.113.10",
      "x-forwarded-for": "198.51.100.1",
    }))).status).toBe(200);
    expect(order).toEqual(["verify", "limit", "send"]);
    expect(verifyHuman).toHaveBeenCalledWith("challenge", "203.0.113.9");
  });
  it("checks availability and request integrity before verifying", async () => {
    const { deps } = setup();
    const verifyHuman = vi.fn(async () => true);
    const handler = createEnquiryHandler({ ...deps, configured: () => false, verifyHuman });
    expect((await handler(request(valid))).status).toBe(503);
    expect((await handler(request(valid, { Origin: "https://evil.example" }))).status).toBe(403);
    expect((await handler(request({ ...valid, unexpected: true }))).status).toBe(400);
    expect((await handler(request(valid, { "Idempotency-Key": "bad" }))).status).toBe(400);
    expect(verifyHuman).not.toHaveBeenCalled();
  });
});
