import type { Metadata } from "next";
import { business } from "@/lib/business";
import { retentionDays } from "@/lib/admin-config";
const lastUpdated = "1 December 2026";
// TODO(owner): have a qualified lawyer review this page before launch
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How enquiry information is handled by the Sahu Fabrication Works website.",
};
export default function Privacy() {
  const days = retentionDays();
  return (
    <>
      <article className="section wrap prose page-content">
        <h1 className="content-title">Privacy policy.</h1>
        <p>Last updated: {lastUpdated}</p>
        {days === null && (
          <p className="notice">
            Online enquiry storage is awaiting configuration. You can contact
            us by email while the enquiry desk is being set up.
          </p>
        )}
        <h2>Who we are</h2>
        <p>{business.name}, {business.verifiedAddress}.</p>
        {business.legalOwnerName && <p>Proprietor: {business.legalOwnerName}.</p>}
        <h2>Information you choose to share</h2>
        <p>
          The enquiry form asks for your name, phone number, required service
          and message. Email is optional. Please do not include sensitive
          personal information, identity documents or payment details.
        </p>
        <h2>How your enquiry is used</h2>
        <p>
          When delivery is enabled, your details are used to understand and
          respond to your fabrication enquiry. The form does not create an
          account, subscribe you to marketing or accept file uploads.
        </p>
        <h2>Delivery and service providers</h2>
        <p>
          When enabled, enquiries and staff follow-up notes are stored in
          Upstash Redis and available only through our private admin desk.
          If email notifications are configured, a copy of the enquiry is sent
          to our business email using Resend. The website uses Vercel hosting. A
          hashed network address is used by Upstash Redis to enforce temporary
          abuse limits. Cloudflare Turnstile checks submissions for automated
          abuse and may process network and browser information for that purpose.
          The application does not log your message or contact
          information.
        </p>
        <h2>When delivery is unavailable</h2>
        <p>
          The form reports that an enquiry has not been sent or cannot be
          confirmed. You can copy your enquiry to your device. Drafts are not
          saved in browser storage by this website. Email acceptance does not
          guarantee that an email has reached the recipient’s inbox.
        </p>
        {days !== null && (
          <>
            <h2>How long we keep enquiries</h2>
            <p>Website enquiries and internal notes are automatically removed from the admin inbox {days} days after submission. Editing an enquiry does not extend this period. Copies sent to our email inbox are managed separately; contact us to request removal.</p>
          </>
        )}
        <h2>Your rights</h2>
        <p>
          You may ask us to access, correct or erase the personal information
          you shared, or withdraw consent for its use. We will consider requests
          under applicable law, including provisions of India’s Digital Personal
          Data Protection Act, 2023 as they come into force. Withdrawing consent
          may prevent us from continuing to respond to your enquiry. This notice
          does not claim full compliance with every legal requirement.
        </p>
        {(business.privacyEmail || business.enquiryEmail) && (
          <>
            <h2>How to contact us about your data</h2>
            <p>Send your privacy request to <a href={`mailto:${business.privacyEmail || business.enquiryEmail}`}>{business.privacyEmail || business.enquiryEmail}</a>.</p>
          </>
        )}
        <h2>Cookies and external services</h2>
        <p>
          No advertising cookies or analytics are installed by this application.
          The private admin desk uses an essential, secure sign-in cookie that
          expires after eight hours. No customer enquiry drafts are saved in
          browser storage.
          The embedded Google Map loads from Google and may send Google your
          network address and browser information or use cookies under its own
          privacy terms. Get Directions opens Google Maps, where you can choose
          a starting point or allow Google to use your location. This website
          does not request or store your current location. Call and WhatsApp
          links remain unavailable until the business confirms its phone number.
        </p>
        <h2>Children</h2>
        <p>This website is not directed at children under 18. Please do not submit a child’s personal information through the form.</p>
        <h2>Your choice</h2>
        <p>
          Only submit details you want the business to use for this enquiry.
          Consent is required before submission. You can choose not to submit
          the form.
        </p>
        <h2>Changes to this policy</h2>
        <p>We may update this policy when our practices or applicable requirements change. The date above identifies the latest update.</p>
      </article>
    </>
  );
}
