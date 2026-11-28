import type { Metadata } from "next";
import { CTA } from "@/components/common";
import { Gallery } from "@/components/gallery";
import { WorkshopGallery } from "@/components/workshop-gallery";
import { PhotoCollection } from "@/components/photo-collection";
export const metadata: Metadata = {
  title: "Workshop & Product Gallery",
  description:
    "See real photographs of our Louis Wadi workshop and explore shutter, gate, aluminium window and fabrication product visuals.",
};
export default function GalleryPage() {
  return (
    <>
      <section className="section wrap page-content">
        <h1 className="content-title">Workshop &amp; product gallery.</h1>
        <PhotoCollection />
        <WorkshopGallery />
        <h2 className="product-gallery-heading">Explore our product range.</h2>
        <p className="notice">
          The product range below uses illustrations and AI-generated visuals.
          These are separate from the real workshop photographs above.
        </p>
        <Gallery />
      </section>
      <CTA />
    </>
  );
}
