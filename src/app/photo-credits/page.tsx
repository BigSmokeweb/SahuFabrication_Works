import type { Metadata } from "next";
import Link from "next/link";
import { servicePhotoCredits } from "@/lib/service-photo-credits";

export const metadata: Metadata = {
  title: "Photo Credits",
  description:
    "Photographers, sources and licences for representative service photographs on the Sahu Fabrication Works website.",
};
export default function PhotoCredits() {
  return (
    <article className="section wrap prose page-content">
      <h1 className="content-title">Photo credits.</h1>
      <p>
        Our service photographs show representative examples. They do not depict
        projects completed by Sahu Fabrication Works or imply endorsement by the
        photographers or any brands shown. Visit{" "}
        <Link href="/gallery">our work gallery</Link> to see the projects
        supplied by our workshop.
      </p>
      {servicePhotoCredits.map((photo) => (
        <section key={photo.image}>
          <h2>{photo.category}</h2>
          <p>
            <a href={photo.source}>{photo.title}</a> by {photo.photographer}.
          </p>
          <p>
            Used under the <a href={photo.licenseUrl}>{photo.license}</a>.
            Cropped to a 3:2 frame, resized and converted to WebP for this
            website.
          </p>
          {photo.category === "Sheds & Awnings" && (
            <p>
              The <a href={photo.image}>adapted carport photograph</a> is also
              licensed under CC BY-SA 4.0. This licence applies to that image,
              not to the website’s code or other photographs.
            </p>
          )}
        </section>
      ))}
      <h2>Our own workshop and project photographs</h2>
      <p>
        Workshop and completed-work gallery photographs were provided by the
        business. Their inclusion here does not grant permission to reuse them.
      </p>
    </article>
  );
}
