import type { Metadata } from "next";
import { CTA } from "@/components/common";
import { Gallery } from "@/components/gallery";
export const metadata: Metadata = {
  title: "Product & Project Gallery",
  description:
    "Explore shutter, gate, aluminium window and fabrication product visuals from the Sahu Fabrication Works range.",
};
export default function GalleryPage() {
  return (
    <>
      <section className="section wrap page-content">
        <h1 className="content-title">Our product gallery.</h1>
        <p className="notice">
          Product illustrations and AI-generated visuals. Verified project
          photography is awaiting owner approval.
        </p>
        <Gallery />
      </section>
      <CTA />
    </>
  );
}
