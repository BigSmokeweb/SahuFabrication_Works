import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/common";
import { WorkshopGallery } from "@/components/workshop-gallery";
import { PhotoCollection } from "@/components/photo-collection";
export const metadata: Metadata = {
  title: "Our Work Gallery",
  description:
    "Explore a selection of fabrication work by Sahu Fabrication Works, alongside photographs of our shops in Louis Wadi, Thane West.",
};
export default function GalleryPage() {
  return (
    <>
      <section className="section wrap page-content">
        <h1 className="content-title">Some of our work.</h1>
        <PhotoCollection />
        <WorkshopGallery />
        <div className="work-next-step">
          <div>
            <p className="eyebrow">SOMETHING IN MIND?</p>
            <h2>Find the right fit for your space.</h2>
          </div>
          <Link className="button" href="/services">
            Explore products &amp; services <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
