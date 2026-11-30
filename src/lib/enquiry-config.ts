import { isAdminConfigured, retentionDays } from "./admin-config";
// Server-side availability check; only its boolean result reaches the form.
export function isEnquiryDeliveryConfigured() {
  return (
    [
      "UPSTASH_REDIS_REST_URL",
      "UPSTASH_REDIS_REST_TOKEN",
      "RATE_LIMIT_SALT",
      "SITE_URL",
      "TURNSTILE_SECRET_KEY",
      "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
    ].every((key) => !!process.env[key]) && process.env.VERCEL === "1" &&
    isAdminConfigured() && retentionDays() !== null
  );
}
