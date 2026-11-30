import { createHmac } from "node:crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { cookies } from "next/headers";
import {
  adminCookie,
  adminResponse,
  createAdminSession,
  sessionSeconds,
  validAdminOrigin,
  verifyPassword,
} from "@/lib/admin-auth";
import { isAdminConfigured } from "@/lib/admin-config";
import { readBoundedJson } from "@/lib/request-json";
export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!validAdminOrigin(request))
    return adminResponse(403, { message: "Please reload the sign-in page." });
  if (!isAdminConfigured())
    return adminResponse(503, { message: "Admin sign-in is awaiting setup." });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return adminResponse(415, { message: "Use the sign-in form." });
  try {
    const ip =
      process.env.VERCEL === "1"
        ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
        : process.env.NODE_ENV === "development"
          ? "local-development"
          : null;
    if (!ip)
      return adminResponse(503, {
        message: "Sign-in is temporarily unavailable.",
      });
    const limiter = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "15 m"),
      prefix: "sahu:admin:login",
      analytics: false,
      timeout: 3000,
    });
    const identity = createHmac("sha256", process.env.RATE_LIMIT_SALT!)
      .update(ip)
      .digest("hex");
    const limits = await Promise.all([
      limiter.limit(identity),
      limiter.limit("global", { rate: 1 }),
    ]);
    if (limits.some((limit) => !limit.success || limit.reason === "timeout"))
      return adminResponse(429, {
        message: "Too many sign-in attempts. Try again in 15 minutes.",
      });
    let data: unknown;
    try {
      data = await readBoundedJson(request, 2048);
    } catch {
      return adminResponse(400, {
        message: "Please check your sign-in details.",
      });
    }
    if (
      !data ||
      typeof data !== "object" ||
      !("email" in data) ||
      !("password" in data) ||
      typeof data.email !== "string" ||
      typeof data.password !== "string"
    )
      return adminResponse(400, { message: "Enter your email and password." });
    const passwordMatches = verifyPassword(
      data.password,
      process.env.ADMIN_PASSWORD_HASH!,
    );
    if (
      data.email.trim().toLowerCase() !==
        process.env.ADMIN_EMAIL!.toLowerCase() ||
      !passwordMatches
    )
      return adminResponse(401, { message: "Email or password is incorrect." });
    const token = await createAdminSession();
    (await cookies()).set(adminCookie, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: sessionSeconds,
    });
    return adminResponse(200, { message: "Signed in." });
  } catch {
    return adminResponse(503, {
      message: "Sign-in is temporarily unavailable. Please try again.",
    });
  }
}
