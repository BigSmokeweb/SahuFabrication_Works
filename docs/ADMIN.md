# Private enquiry desk

The admin desk is at `/admin`. It uses the same red, white and charcoal palette and awning logo as the public website. There is no public navigation link to it. Authentication, rather than the hidden link, protects customer information.

## Configure

1. Use the existing Upstash Redis integration. Configure `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RATE_LIMIT_SALT` and the canonical `SITE_URL` in Vercel. Use a persistent database with an appropriate no-eviction policy. Customer records must not be stored in a disposable cache.
2. Run `npm run admin:setup` locally in an interactive terminal. It prompts for your admin email and a password of at least 14 characters, masks password entry, and stores only a salted scrypt hash in ignored `.env.local`. Do not paste passwords or service credentials into chat or commit them.
3. Privately copy `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` from `.env.local` into the production environment. This is a dedicated website-admin password, not your Gmail password. The approved `ENQUIRY_RETENTION_DAYS` is `180`.
4. Configure `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` for the production hostname. Public submissions require Vercel's trusted client IP, the shared rate limiter, human verification, configured admin access and a valid retention period. There is no development bypass for real submissions.
5. Redeploy, sign in at `/admin`, and submit a clearly labelled test enquiry through `/contact`. Confirm it appears, that a status and note survive refresh, and that signing out prevents access to the API. No production test messages are sent automatically by setup.

Optional email alerts use the existing `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` (verified sender) and `ENQUIRY_TO_EMAIL=sahufabrication.info@gmail.com`. A saved enquiry is accepted even if notification fails. Email is not the database and is not required for inbox receipt.

## Operation

- On the Contact page, click outside the form and type `sahuadmin` to open `/admin`. This case-insensitive navigation shortcut ignores typing inside form fields, resets after a five-second pause, and never bypasses sign-in. It is a convenience, not a password or access control.
- View newest enquiries first, search loaded records by customer, phone or service, and load older pages of 50. Counts explicitly refer to loaded enquiries, not all historical records.
- Filter New, follow-ups (Contacted or Quoted), and Completed. Save status and private notes together. Changes are not emailed to customers.
- Unsaved notes prompt before switching records, refreshing, signing out or closing the tab. Concurrent updates return a conflict rather than overwriting staff notes.
- Call, email and WhatsApp links open the corresponding app; they do not send messages automatically.
- Redis atomically stores enquiry records and inbox indexes. Repeating the same idempotency key with the same content cannot duplicate or overwrite a record. A different payload with that key is rejected.
- Records and notes expire 180 days after submission; updating a record preserves its original expiry. A separate expiry index removes stale identifiers when the inbox is read. Email copies are managed separately.
- Admin sessions are random 256-bit tokens. Redis stores their SHA-256 digests, not raw cookies. Cookies are HttpOnly, SameSite Strict and Secure in production, expire after eight hours, and are revoked on logout. Rotating the configured email or password hash invalidates existing sessions.
- Admin APIs authenticate every read and update. Mutations enforce the canonical Origin and bounded JSON bodies. Login is rate limited. Pages and APIs are non-cacheable and excluded from search; no enquiry data is saved in localStorage or logs.
- If access is lost, run setup again and update the production email/password hash. There is no public password-reset endpoint or shared default password.

## Local design preview

Run the development server and open `/admin/preview` for fictional sample enquiries. The preview is unavailable in production and never reads or writes the live enquiry store. Production `/admin` only shows real, authenticated records, or the sign-in/setup screen.

## Validation boundary

Automated tests cover authentication checks, origin checks, password hashing, body limits, submission ordering and notification failures. A real Upstash/Turnstile/Vercel round trip requires the owner's configured services; passing mocked tests is not evidence that production delivery has been enabled.
