import { business, directionsLink, phoneLink } from "./business";
import { categories } from "./services";

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function websiteJsonLd(details = business) {
  if (!details.siteUrl) return null;
  const url = new URL("/", details.siteUrl).href;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": new URL("/#website", url).href,
    name: details.name,
    url,
    inLanguage: "en-IN",
    publisher: { "@id": new URL("/#business", url).href },
  };
}

export function localBusinessJsonLd(details = business) {
  if (!details.siteUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": new URL("/#business", details.siteUrl).href,
    name: details.name,
    url: details.siteUrl,
    image: new URL("/images/workshop/workshop-interior.webp", details.siteUrl).href,
    email: details.enquiryEmail,
    sameAs: ["https://maps.app.goo.gl/JN7yfYjikLEkuGYd8"],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Beside New Lucky Autoparts, near Riddhi Siddhi Complex, Louis Wadi",
      addressLocality: "Thane West",
      addressRegion: "Maharashtra",
      postalCode: "400604",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.1974905,
      longitude: 72.9621853,
    },
    hasMap: directionsLink,
    areaServed: "Thane",
    knowsAbout: categories.map((category) => category.title),
    ...(details.verifiedPhone
      ? { telephone: phoneLink(details.verifiedPhone).slice(4) }
      : {}),
    ...(details.established !== null
      ? { foundingDate: String(details.established) }
      : {}),
  };
}

export function serviceJsonLd(name: string, slug: string) {
  if (!business.siteUrl) return null;
  const url = (path: string) => new URL(path, business.siteUrl!).href;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        url: url(`/services/${slug}`),
        provider: {
          "@type": "HomeAndConstructionBusiness",
          "@id": url("/#business"),
          name: business.name,
          url: business.siteUrl,
        },
        areaServed: "Thane",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: url("/") },
          { name: "Services", item: url("/services") },
          { name, item: url(`/services/${slug}`) },
        ].map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...item,
        })),
      },
    ],
  };
}
