# Website technical documentation

Setup, maintenance and verification notes for the Sahu Fabrication Works website. See [README.md](README.md) for information about the shop.

## Built in motion

A silent 25-second company motion edit. Its editable HTML, rendering script and license notices are retained in `E:\Sahu\Sahu-Local-Archive`, alongside earlier design notes and unused asset drafts. The README preview remains in this repository.

Created with [Bang Motion](https://github.com/bangtutorial/bang-motion), using the company logo and existing product visuals. Product imagery is AI-generated and does not represent completed Sahu projects. The animation uses Barlow Condensed under the SIL Open Font License.

## Development

The project folder retains the active website, configuration, tests and the selected `Images/` folder. Historical notes, unused asset drafts and one-off scripts are archived locally at `E:\Sahu\Sahu-Local-Archive` and are not uploaded to GitHub. Generated test reports can be recreated by running the checks below.

Use Node.js 24 LTS and npm. This workspace was also tested with Node.js 26.13.0.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview:

```sh
npm run build
npm run start
```

## Pages and features

- Home with an accessible manual slider, company introduction, service categories and enquiry CTAs.
- About, products/services, 35 distinct category/product detail URLs, gallery with five work categories and keyboard-accessible image dialog, contact, privacy and 404.
- Service landing pages open directly with the product image, title and explanation, followed by configuration cards, quotation guidance, six workflow cards, applications, keyboard-accessible guide tabs, FAQs and related products. Enquiry links open the contact page with the service preselected. Detailed content is server rendered; inactive guide panels remain in the HTML.
- Rounded responsive navigation with a searchable services mega menu, seven category selectors, direct product links, keyboard dismissal and outside-click closing. Search filters the local service catalogue without sending queries to a third party.
- Skip link, focus indicators, reduced-motion support and original product visuals.
- React Hook Form and Zod enquiry validation; matching server validation, request-size limits, same-origin checks, honeypot, shared Upstash rate limits, Resend plain-text email and idempotency keys.
- Copy-enquiry fallback; no enquiry draft or customer data stored in browser storage.
- Nonce-based script CSP, security headers, preview noindex, sitemap and robots routes.

## Technology

Next.js 16.4.6, React 19.3.1, strict TypeScript, Tailwind CSS, Lucide, React Hook Form, Zod, Resend and Upstash. CSS handles transitions and accessibility preferences. Pointer Events and a small interruptible spring provide hero-swipe feedback without an additional animation runtime. Content pages use server rendering so each response can have a fresh CSP nonce. A private admin desk uses Upstash Redis for enquiries and server-side sessions, with owner-approved 180-day enquiry expiry. There are no public customer accounts, analytics or uploads.

## Final gallery

The owner-reviewed names are now stored directly in `src/lib/gallery-photos.ts`, with corrected spelling and five work categories. The final gallery has 38 work photographs, category filters and a keyboard-accessible viewer that follows the active category. Editing inputs, localStorage draft reads, export controls and the temporary editor component have been removed. The owner export remains archived locally. Rejected and duplicate photo copies were deleted after the final 38 selected photos were verified. IDs remain stable for maintenance; generic photo-number labels are not displayed. Product concept illustrations stay on the service pages, while the gallery contains work and shop photographs.

## Camera label cleanup

Photos 51, 53, 57, 59, 60, 61 and 62 use edited `photo-<id>-clean.webp` assets in `public/images/gallery/`. The built-in image editing tool removed their Realme camera branding and date/time overlays. The named, cleaned versions are retained in the local `Images/` folder. Older camera-stamped copies were removed at the owner's request. New asset filenames ensure the gallery requests the cleaned versions instead of cached originals. No other gallery photographs were replaced.

The same editing prompt was used for all seven images:

> Edit target: the provided real photograph of completed fabrication work. Remove only the yellow 'realme' camera label, the white 'Shot on realme C3' text, and the date/time stamp immediately below it near the bottom center. Seamlessly reconstruct the small areas covered by this camera overlay using the immediately surrounding scene textures. Preserve the original photograph, full framing, aspect ratio, lighting, colours, all architecture, shutters, metalwork, background, objects, and every other sign/text exactly. Do not crop, redesign, beautify, change materials, add objects, or alter any other details. This is a precise camera-label cleanup for a portfolio photograph, not a new rendering.

## Workshop photographs

Gallery asset paths, dimensions, final titles and categories are maintained in `src/lib/gallery-photos.ts`. The ignored `Images/` folder contains exactly 38 selected photos with descriptive filenames: 31 original JPEGs and seven cleaned WebP files. Their paths are recorded in `sourceFile`. Redundant photos in the old image folders and rejected-photo archives have been deleted. Active website assets in `public/images/` remain required by the website.

An owner-authorized WhatsApp photo batch marked Today, 28 November 2026 at 10:31 pm, contained 67 images and 10 videos. Only the 67 images were saved to `New/2026-11-28/`; 28 selected work photographs were added as Photos 44–71. Exact duplicates, personal notes, adverts and reference screenshots were excluded from the public gallery. After the final storage cleanup, only the selected, descriptively named copies remain in `Images/`.

The three files in `public/images/workshop/` were sourced from the owner-supplied [Google Maps listing](https://maps.app.goo.gl/JN7yfYjikLEkuGYd8), where they are attributed to Sahu Fabrication Works and dated November 2026. Added at the owner's request on 28 November 2026. Images were converted to WebP without altering their content; the website uses responsive crops. The original dimensions are 1448×1086 (frontage) and 1086×1448 (side and interior). Frontage photo ID: `CIABIhAd6ZZ9GUdbBdBTIMyXRHm2`; side photo ID: `CIABIhBi03ts6Vl1UKYvmddF-Zn0`; interior photo ID: `CIABIhDADOFlO0MukzRXl_eRclfM`. Shop photos are shown on Home, About, Gallery and Contact. Product concept images remain on the products/services pages.

## Business configuration

The owner identified `workshop-interior.webp` as the main shop and `workshop-frontage.webp` / `workshop-side.webp` as two views of the second shop. The gallery shows the main shop first. Visitor guidance on Gallery, Contact and the shared directions section asks visitors to check the other shop if either is closed. The map card has no photo above it.

Edit `src/lib/business.ts`. The owner confirmed the workshop is beside New Lucky Auto Parts, near Riddhi Siddhi Complex, Apartment, Louis Wadi, Thane West, Thane, Maharashtra 400604, India. The owner supplied the Sahu Fabrication Works Google Maps listing (https://maps.app.goo.gl/JN7yfYjikLEkuGYd8). The embedded map and directions target its exact Google feature ID, 0x3be7b96440bfed79:0x34ea90195f1d1ef, at 19.1974905, 72.9621853. Directions omit a fixed origin so visitors can choose their own starting point in Google Maps. Phone numbers and the 1970 establishment date remain **unverified** and excluded. Call and WhatsApp links remain disabled.

All 29 supplied services are represented across seven categories. Detailed guides cover operation, configuration, applications, the six-stage enquiry-to-installation process, site considerations, care, quotation factors and FAQs. Individual products have specific explanations in `src/lib/service-guides.ts`. Stainless steel grades, certifications, statistics, reviews and guarantees are intentionally absent until verified.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
npm audit
npm audit --omit=dev
```

CI runs lint, TypeScript, unit tests, dependency audits, the production build and browser tests. Separate workflows scan for secrets and run CodeQL. See [SECURITY.md](SECURITY.md) and [DEPLOYMENT.md](DEPLOYMENT.md) for operational requirements.

## Repository and release

Only `main` is retained. Commits are authored by Milind Sahu. Scheduled Dependabot version-update PRs are paused at the owner's request. Publishing source does not deploy the website. Verified phone details, enquiry delivery setup and deployment verification remain pending.

## Monthly maintenance

- Run `npm audit` and review reported vulnerabilities.
- Update dependencies in a reviewed change.
- Rerun CI, including the build and browser tests, before publishing.
## Enquiry admin desk

Private inbox, sign-in, storage, retention and deployment setup are documented in [docs/ADMIN.md](docs/ADMIN.md). The owner-approved inbox retention is 180 days. Email notifications are optional; durable inbox storage is required before the contact form accepts a submission.
