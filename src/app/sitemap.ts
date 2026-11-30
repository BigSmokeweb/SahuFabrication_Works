import type { MetadataRoute } from "next";
import { categories, services } from "@/lib/services";
const lastModified = "2026-12-01T00:00:00.000Z";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL;
  if (!base) return [];
  return [
    ...new Set([
      "",
      "/about",
      "/services",
      "/gallery",
      "/contact",
      "/privacy",
      "/terms",
      "/photo-credits",
      ...categories.map((c) => "/services/" + c.slug),
      ...services.map((s) => "/services/" + s.slug),
    ]),
  ].map((path) => ({ url: base + path, lastModified }));
}
