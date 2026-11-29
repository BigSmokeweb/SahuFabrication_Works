import { expect, it } from "vitest";
import {
  business,
  directionsLink,
  mapEmbedLink,
  phoneLink,
  whatsappLink,
} from "../../src/lib/business";
import { categories, services } from "../../src/lib/services";
import { getServiceGuide } from "../../src/lib/service-guides";
it("keeps the unconfirmed phone and establishment year unpublished", () => {
  expect(business.verifiedPhone).toBeNull();
  expect(business.established).toBeNull();
});
it("publishes the owner-confirmed address beside New Lucky Auto Parts", () => {
  expect(business.verifiedAddress).toBe(
    "Beside New Lucky Autoparts, near Riddhi Siddhi Complex, Apartment, Louis Wadi, Thane West, Thane, Maharashtra 400604, India",
  );
});
it("links maps and directions to the exact Sahu listing with an open origin", () => {
  const directions = new URL(directionsLink);
  const embed = new URL(mapEmbedLink);
  expect(directions.origin).toBe("https://www.google.com");
  expect(decodeURIComponent(directions.pathname)).toContain(
    "/maps/dir//Sahu Fabrication Works,",
  );
  expect(directions.pathname).toContain(
    "!1s0x3be7b96440bfed79:0x34ea90195f1d1ef",
  );
  expect(directions.searchParams.has("origin")).toBe(false);
  expect(embed.origin).toBe("https://www.google.com");
  expect(embed.pathname).toBe("/maps/embed");
  expect(embed.searchParams.get("pb")).toContain(
    "0x3be7b96440bfed79:0x34ea90195f1d1ef!2sSahu Fabrication Works",
  );
});
it("formats contact links", () => {
  expect(phoneLink("98690 24674")).toBe("tel:+919869024674");
  expect(whatsappLink("9869024674")).toBe("https://wa.me/919869024674");
});
it("includes all 29 supplied services with unique product URLs", () => {
  expect(services).toHaveLength(29);
  expect(new Set(services.map((s) => s.slug)).size).toBe(29);
  expect(categories).toHaveLength(7);
});
it("resolves every guide and gives individual products distinct explanations", () => {
  for (const category of categories)
    expect(getServiceGuide(category.slug)).not.toBeNull();
  const introductions = services.map((service) => {
    const guide = getServiceGuide(service.slug);
    expect(guide, service.title).not.toBeNull();
    expect(guide!.faqs.length).toBeGreaterThanOrEqual(4);
    if (service.slug !== service.category.slug) {
      expect(guide!.mechanism).not.toBe(
        getServiceGuide(service.category.slug)!.mechanism,
      );
    }
    return guide!.overview[0];
  });
  expect(new Set(introductions).size).toBe(services.length);
  expect(getServiceGuide("unknown-service")).toBeNull();
});

it("keeps unconfirmed legal and privacy details unpublished", () => {
  expect(business.privacyEmail).toBeNull();
  expect(business.retentionMonths).toBeNull();
  expect(business.legalOwnerName).toBeNull();
  expect(business.gstin).toBeNull();
});
