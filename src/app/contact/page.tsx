import { headers } from "next/headers";
import { JsonLd } from "@/components/json-ld";
import { localBusinessJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry-form";
import { AdminShortcut } from "@/components/admin-shortcut";
import { isEnquiryDeliveryConfigured } from "@/lib/enquiry-config";
import { shopVisitNote } from "@/lib/workshop";
import {
  business,
  directionsLink,
  phoneLink,
  whatsappLink,
} from "@/lib/business";
export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Discuss your rolling shutter, gate, aluminium window or fabrication requirement with Sahu Fabrication Works in Thane West.",
};
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const nonce = (await headers()).get("x-nonce") || undefined;
  const enabled = isEnquiryDeliveryConfigured();
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <AdminShortcut />
      <section className="section wrap contact-layout page-content">
        <div className="contact-info">
          <p className="eyebrow">GET IN TOUCH</p>
          <h1 className="content-title">Get in touch.</h1>
          <p>
            Include your site location, approximate dimensions and preferred
            service so we can understand your requirements.
          </p>
          <div className="contact-item">
            <h3>Our location</h3>
            <p>{business.locality}</p>
            {business.verifiedAddress ? (
              <>
                <p>{business.verifiedAddress}</p>
                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
                <Image
                  className="contact-workshop-photo"
                  src="/images/workshop/workshop-interior.webp"
                  alt="Sahu Fabrication Works main shop with rolling shutters and fabrication machinery"
                  width={1086}
                  height={1448}
                  sizes="(max-width: 700px) 100vw, 45vw"
                />
                <p>
                  <strong>Main shop</strong>
                </p>
                <p>{shopVisitNote}</p>
              </>
            ) : (
              <p>
                Workshop address and directions will be added after
                confirmation.
              </p>
            )}
          </div>
          <div className="contact-item">
            <h3>Call & WhatsApp</h3>
            {business.verifiedPhone ? (
              <p>
                <a href={phoneLink(business.verifiedPhone)}>
                  {business.verifiedPhone}
                </a>
                <br />
                <a href={whatsappLink(business.verifiedPhone)}>
                  Chat on WhatsApp
                </a>
              </p>
            ) : (
              <p>
                Our direct phone number is being confirmed. You can email us at{" "}
                <a href={`mailto:${business.enquiryEmail}`}>{business.enquiryEmail}</a>.
              </p>
            )}
          </div>
          <div className="contact-item">
            <h3>Helpful details to share</h3>
            <p>
              Opening measurements · Site location · Manual or motorised
              operation · Finish preferences · Installation requirements
            </p>
          </div>
        </div>
        <EnquiryForm service={service} enabled={enabled} nonce={nonce} />
      </section>
    </>
  );
}
