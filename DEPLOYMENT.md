# Deployment and operations

## Vercel preview

1. Import the existing `BigSmokeweb/SahuFabrication_Works` repository. Do not create another repository. Select Next.js, Node.js 24, `npm ci`, and `npm run build`.
2. Deploy a development branch as a Vercel Preview. The application sends `X-Robots-Tag: noindex, nofollow` outside Vercel Production and robots disallows indexing. Use Vercel deployment protection as well; noindex is not access control.
3. Set `SITE_URL` to the exact canonical origin for the environment, without a trailing slash. A current Vercel preview origin from `VERCEL_URL` is accepted automatically. Test preview and production values separately.
4. For optional email alerts, configure `RESEND_API_KEY`, a domain-verified `ENQUIRY_FROM_EMAIL`, and the owner-approved `ENQUIRY_TO_EMAIL`. The private inbox is the source of truth; an email failure does not reject a saved enquiry.
5. Provision Upstash Redis and set its HTTPS REST URL/token. Generate a high-entropy `RATE_LIMIT_SALT` and store it as a secret. Set expirations/retention and access controls in the provider. Do not commit actual values.
6. Confirm the call/WhatsApp number and full address in `src/lib/business.ts`. Confirm the establishment year before adding it to business copy. Add verified LocalBusiness JSON-LD and canonical metadata after the domain/location are approved.
7. Follow [private admin setup](docs/ADMIN.md): configure `ADMIN_EMAIL`, a salted `ADMIN_PASSWORD_HASH` generated locally with `npm run admin:setup`, and `ENQUIRY_RETENTION_DAYS=180` (approved by the owner). Website enquiries remain disabled until admin access, storage and human verification are configured.
8. Run the checks listed in TECHNICAL.md, submit one clearly labelled controlled enquiry, confirm it appears in the authenticated admin inbox, save a note/status and refresh, then verify logout blocks the API. If email alerts are configured, also confirm actual mailbox receipt. Test failure handling and the shared limiter across separate instances. No production enquiry or email was sent in local tests.

## Production approval

Only promote after owner approval, passing CI, zero known unresolved high/critical audit findings, configured delivery and verified business content. Connect the approved domain; verify DNS, valid TLS, HTTP-to-HTTPS redirects, canonical URLs, no mixed content, production CSP, indexing and all contact actions. A local build does not verify these items.

## Monitoring

Use Vercel's restricted runtime logs for fixed `enquiry_delivery_failed`, `enquiry_service_unavailable` and `enquiry_notification_unavailable` events. The last event concerns an optional alert, not loss of a saved record. Configure alerts and review high 5xx/429 rates after owner account access is provided. Check Resend accepted/delivered/bounced events if email is enabled. Never include raw customer data in telemetry. Configure uptime monitoring for `/` and service status using owner-approved services; no monitoring account was created.

## Rollback and recovery

Record the current production deployment ID before promotion. In Vercel, promote the previous known-good deployment if error rates or delivery failures increase. Restore its matching environment configuration separately if it changed. Re-run a controlled delivery check. Customer enquiries live in Upstash Redis and expire 180 days after submission; deployment rollback must not clear that database. The owner manages any provider backups and email-copy retention separately. Password-hash rotation invalidates existing admin sessions.

## GitHub

The owner maintains this repository on `main` with commits under Milind Sahu. Check Website checks, the secrets scan and CodeQL on each published revision. Enable dependency review/secret scanning/private security reporting and branch rules where supported; those repository settings are not configured by these files. Workflows use read-only permissions except CodeQL security-event upload, and official pinned action revisions. No `pull_request_target` is used.

Enable Vercel Deployment Protection for Preview deployments: `noindex` is not access control.

### Turnstile setup

Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in Vercel for Production and Preview, allow the appropriate hostnames in Cloudflare, and redeploy. The public site key is embedded at build time. Keep the secret server-side. Verify the challenge and actual email delivery on a protected preview before launch; missing configuration leaves delivery unavailable.
