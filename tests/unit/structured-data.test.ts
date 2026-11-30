import { expect, it } from "vitest";
import { business } from "../../src/lib/business";
import { categories } from "../../src/lib/services";
import {
  localBusinessJsonLd,
  serializeJsonLd,
  websiteJsonLd,
} from "../../src/lib/structured-data";

it("omits unknown business facts instead of publishing placeholders", () => {
  const data = localBusinessJsonLd({
    ...business,
    siteUrl: "https://sahu.example",
  });
  expect(data).not.toHaveProperty("telephone");
  expect(data).not.toHaveProperty("foundingDate");
  for (const key of [
    "aggregateRating",
    "review",
    "openingHours",
    "priceRange",
  ]) {
    expect(data).not.toHaveProperty(key);
  }
  expect(data?.knowsAbout).toEqual(
    categories.map((category) => category.title),
  );
  expect(data?.image).toBe("https://sahu.example/images/workshop/workshop-interior.webp");
  expect(data?.email).toBe(business.enquiryEmail);
  expect(data?.sameAs).toContain("https://maps.app.goo.gl/JN7yfYjikLEkuGYd8");
  expect(data?.address.postalCode).toBe("400604");
});
it("includes supplied verified phone and founding year", () => {
  const data = localBusinessJsonLd({
    ...business,
    siteUrl: "https://sahu.example",
    verifiedPhone: "9876543210",
    established: 1970,
  });
  expect(data?.telephone).toBe("+919876543210");
  expect(data?.foundingDate).toBe("1970");
});
it("publishes no business JSON-LD without a configured site URL", () => {
  expect(localBusinessJsonLd({ ...business, siteUrl: null })).toBeNull();
});
it("connects the preferred site name to the same business identity", () => {
  const details = { ...business, siteUrl: "https://sahu.example/" };
  const site = websiteJsonLd(details);
  const shop = localBusinessJsonLd(details);
  expect(site?.["@type"]).toBe("WebSite");
  expect(site?.name).toBe(business.name);
  expect(site?.url).toBe("https://sahu.example/");
  expect(site?.publisher["@id"]).toBe(shop?.["@id"]);
  expect(websiteJsonLd({ ...business, siteUrl: null })).toBeNull();
});
it("escapes script breakout characters while preserving JSON content", () => {
  const data = { name: "</script><script>alert(1)</script>" };
  const encoded = serializeJsonLd(data);
  expect(encoded).not.toContain("<");
  expect(encoded).toContain("\\u003c");
  expect(JSON.parse(encoded)).toEqual(data);
});
