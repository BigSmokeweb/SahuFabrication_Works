import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const dev = process.env.NODE_ENV === "development";
  const localPreview = ["localhost", "127.0.0.1"].includes(
    request.nextUrl.hostname,
  );
  const turnstile = request.nextUrl.pathname === "/contact"
    ? " https://challenges.cloudflare.com"
    : "";
  const csp = `default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${turnstile}${dev ? " 'unsafe-eval'" : ""}; style-src 'self' 'nonce-${nonce}'; style-src-attr 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'${turnstile}${dev ? " ws: wss:" : ""}; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';${dev || localPreview ? "" : " upgrade-insecure-requests;"}`;
  const mapCsp = csp.replace(
    "object-src 'none';",
    `object-src 'none'; frame-src https://www.google.com${turnstile};`,
  );
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", mapCsp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", mapCsp);
  return response;
}
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp)$).*)",
  ],
};
