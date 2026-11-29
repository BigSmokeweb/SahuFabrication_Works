// Server-side availability check; only its boolean result reaches the form.
export function isEnquiryDeliveryConfigured() {
  return (
    [
      "RESEND_API_KEY",
      "ENQUIRY_TO_EMAIL",
      "ENQUIRY_FROM_EMAIL",
      "UPSTASH_REDIS_REST_URL",
      "UPSTASH_REDIS_REST_TOKEN",
      "RATE_LIMIT_SALT",
      "SITE_URL",
      "TURNSTILE_SECRET_KEY",
      "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
    ].every((key) => !!process.env[key]) && process.env.VERCEL === "1"
  );
}
