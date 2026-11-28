import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/services";
import { business, directionsLink, mapEmbedLink } from "@/lib/business";
import { ArrowUpRight, MapPin, ChevronRight, House } from "lucide-react";
export function PageHeading({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="page-heading">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li>
              <Link href="/">
                <House size={14} aria-hidden="true" />
                Home
              </Link>
            </li>
            {(breadcrumbs || [{ label: eyebrow }]).map((item, index, items) => (
              <li key={item.label}>
                <ChevronRight size={13} aria-hidden="true" />
                {item.href ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  <span
                    aria-current={
                      index === items.length - 1 ? "page" : undefined
                    }
                  >
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="heading-copy">
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="cta-enquiry">
          <div>
            <p className="eyebrow">LET’S BUILD SOMETHING THAT FITS</p>
            <h2>Good work starts with a conversation.</h2>
            <p>Share your measurements, your idea, or simply what you need.</p>
          </div>
          <Link className="button white" href="/contact#enquiry">
            Request a Quote
          </Link>
        </div>
        <div className="cta-visit">
          <p className="eyebrow">COME SAY HELLO</p>
          <h2>Visit us for a better understanding.</h2>
          <p>
            Let’s discuss your ideas, materials and the right fit for your space
            in person.
          </p>
          <a
            className="button white"
            href={directionsLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="visit-help">
            Find Sahu Fabrication Works on Google Maps. Choose your starting
            point for directions to our workshop.
          </p>
          <span className="visit-arrow" aria-hidden="true">
            <svg className="visit-arrow-wide" viewBox="0 0 320 116">
              <path d="M8 27C92 90 184 95 252 40L237 24L310 10L285 81L272 65C194 121 96 106 8 27Z" />
            </svg>
            <svg className="visit-arrow-down" viewBox="0 0 116 320">
              <path
                d="M8 27C92 90 184 95 252 40L237 24L310 10L285 81L272 65C194 121 96 106 8 27Z"
                transform="translate(116 0) rotate(90)"
              />
            </svg>
          </span>
        </div>
        <div className="visit-map">
          <iframe
            title="Sahu Fabrication Works on Google Maps, Louis Wadi, Thane West"
            src={mapEmbedLink}
            loading="lazy"
            referrerPolicy="no-referrer"
            allowFullScreen
          />
          <div className="visit-location">
            <MapPin size={20} aria-hidden="true" />
            <div>
              <strong>{business.name}</strong>
              <p>{business.verifiedAddress}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ServiceCards({
  limit = categories.length,
}: {
  limit?: number;
}) {
  return (
    <div className="service-grid">
      {categories.slice(0, limit).map((c) => (
        <Link
          className="service-card"
          key={c.slug}
          href={"/services/" + c.slug}
        >
          <div className="service-image">
            <Image
              src={c.image}
              alt={c.title}
              width={1200}
              height={800}
              sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
            />
          </div>
          <div className="service-copy">
            <h3>{c.title}</h3>
            <p>{c.short}</p>
            <span className="text-link">Explore {c.title.toLowerCase()}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
