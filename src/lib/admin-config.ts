export function retentionDays() {
  const days = Number(process.env.ENQUIRY_RETENTION_DAYS);
  return Number.isInteger(days) && days >= 1 && days <= 730 ? days : null;
}

export function isAdminConfigured() {
  return !!(
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN &&
    process.env.ADMIN_EMAIL &&
    /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(
      process.env.ADMIN_PASSWORD_HASH || "",
    ) &&
    process.env.RATE_LIMIT_SALT &&
    process.env.SITE_URL
  );
}
