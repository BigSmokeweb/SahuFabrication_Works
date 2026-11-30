import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms for using the Sahu Fabrication Works website and sending fabrication enquiries.",
};
const lastUpdated = "29 November 2026";
// TODO(owner): have a qualified lawyer review this page before launch
export default function Terms() {
  return (
    <article className="section wrap prose page-content">
      <h1 className="content-title">Terms of use.</h1>
      <p>Last updated: {lastUpdated}</p>
      <h2>About this website</h2>
      <p>
        {business.name} provides this website for information about its
        fabrication services. Website content is not an offer to enter into a
        contract.
      </p>
      {business.legalOwnerName && <p>Proprietor: {business.legalOwnerName}.</p>}
      <h2>Enquiries and quotations</h2>
      <p>
        An enquiry is not an order. Prices, timelines and specifications
        discussed through the website are indicative until a written quotation
        is agreed and accepted.
      </p>
      <h2>Site measurements and installation</h2>
      <p>
        Final dimensions, materials and the scope of work are confirmed on site.
        Installation arrangements and any site preparation are agreed for the
        specific project before work proceeds.
      </p>
      <h2>Product images</h2>
      <p>
        Product illustrations are visual concepts, not photographs of completed
        projects. Licensed service photographs show representative examples;
        see our <Link href="/photo-credits">photo credits</Link> for sources and
        licences. The work gallery and workshop photographs show actual work and
        premises. Images do not guarantee that a particular design, material or
        finish is suitable for your site.
      </p>
      <h2>Warranty</h2>
      <p>
        Any warranty is stated in the written quotation for the specific
        project.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not send abusive, automated or fraudulent submissions, impersonate
        another person, or attempt to disrupt the website or its security
        controls.
      </p>
      <h2>Third-party services</h2>
      <p>
        Google Maps provides maps and directions. Enquiry delivery uses Resend,
        Vercel and Upstash when configured, with Cloudflare Turnstile for abuse
        checks. Their availability and terms are separate from ours. Read our{" "}
        <Link href="/privacy">Privacy Policy</Link> for information about how
        enquiry details are handled.
      </p>
      {/* TODO(owner/lawyer): review */}
      <h2>Limitation of liability and governing law</h2>
      <p>
        We aim to keep website information accurate, but do not guarantee
        uninterrupted access or that all information is complete or current. To
        the extent permitted by applicable law, we are not liable for indirect
        loss arising from use of this informational website. Nothing here
        excludes rights or liability that cannot lawfully be excluded. These
        terms are governed by the laws of India, with courts at Thane,
        Maharashtra having jurisdiction.
      </p>
      <h2>Changes to these terms</h2>
      <p>
        We may update these terms as the website or services change. The date
        above identifies the latest update.
      </p>
    </article>
  );
}
