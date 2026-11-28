import Image from "next/image";
import { workshopPhotos, workshopMapsLink } from "@/lib/workshop";

export function WorkshopGallery() {
  return (
    <section
      className="workshop-gallery"
      aria-labelledby="workshop-gallery-title"
    >
      <p className="eyebrow">A look at our shop</p>
      <h2 id="workshop-gallery-title">Our workshop in Louis Wadi.</h2>
      <p>
        Explore the frontage, entrance and working space at Sahu Fabrication
        Works.
      </p>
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
