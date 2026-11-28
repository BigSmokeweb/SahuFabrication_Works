import Image from "next/image";
import {
  workshopPhotos,
  workshopMapsLink,
  shopVisitNote,
} from "@/lib/workshop";

export function WorkshopGallery() {
  return (
    <section
      className="workshop-gallery"
      aria-labelledby="workshop-gallery-title"
    >
      <p className="eyebrow">A look at our shops</p>
      <h2 id="workshop-gallery-title">Our shops in Louis Wadi.</h2>
      <p>
        See our main shop and two views of our second shop at Sahu Fabrication
        Works.
      </p>
      <p className="shop-visit-note">{shopVisitNote}</p>
      <div className="workshop-photo-grid">
        {workshopPhotos.map((photo) => (
          <figure key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 700px) 100vw, 33vw"
            />
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <a
        className="workshop-photo-source"
        href={workshopMapsLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        Photos from Sahu Fabrication Works on Google Maps ↗
      </a>
    </section>
  );
}
