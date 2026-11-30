import {
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { Redis } from "@upstash/redis";
import { cookies } from "next/headers";
import { isAdminConfigured } from "./admin-config";

export const adminCookie = "sahu_admin_session";
export const sessionSeconds = 8 * 60 * 60;
export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");

export function hashPassword(
  password: string,
  salt = randomBytes(16).toString("hex"),
) {
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string) {
  if (!/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored) || password.length > 256)
    return false;
  const [salt, expected] = stored.split(":");
  return timingSafeEqual(
    scryptSync(password, salt, 64),
    Buffer.from(expected, "hex"),
  );
}

function credentialVersion() {
  return digest(
    `${process.env.ADMIN_EMAIL}:${process.env.ADMIN_PASSWORD_HASH}`,
  );
}

export function sessionKey(token: string) {
  return `sahu:admin:session:${digest(token)}`;
}

export async function createAdminSession() {
  if (!isAdminConfigured()) throw new Error("Admin unavailable");
  const token = randomBytes(32).toString("hex");
  await Redis.fromEnv().set(sessionKey(token), credentialVersion(), {
    ex: sessionSeconds,
  });
  return token;
}

export async function isAdminAuthenticated() {
  if (!isAdminConfigured()) return false;
  const token = (await cookies()).get(adminCookie)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return false;
  try {
    return (
      (await Redis.fromEnv().get(sessionKey(token))) === credentialVersion()
    );
  } catch {
    return false;
  }
}

export async function destroyAdminSession() {
  const token = (await cookies()).get(adminCookie)?.value;
  if (token && /^[a-f0-9]{64}$/.test(token))
    await Redis.fromEnv().del(sessionKey(token));
}

export function validAdminOrigin(request: Request) {
  try {
    return (
      !!process.env.SITE_URL &&
      request.headers.get("origin") === new URL(process.env.SITE_URL).origin
    );
  } catch {
    return false;
  }
}

export function adminResponse(status: number, data: unknown) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    },
  });
}
