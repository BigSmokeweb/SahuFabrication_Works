"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { galleryPhotos } from "@/lib/gallery-photos";

export function PhotoCollection() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const isOpen = selected !== null;
  const active = selected === null ? null : galleryPhotos[selected];

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  function close() {
    dialog.current?.close();
    setSelected(null);
    trigger.current?.focus();
  }

  function move(direction: number) {
    setSelected((current) =>
      current === null
        ? null
        : (current + direction + galleryPhotos.length) % galleryPhotos.length,
    );
  }

  return (
    <section
      className="photo-collection"
      aria-labelledby="photo-collection-title"
    >
      <p className="eyebrow">PHOTO COLLECTION</p>
      <h2 id="photo-collection-title">A closer look.</h2>
      <p>
        Browse our collection of {galleryPhotos.length} photographs and
        reference images. Select any image for a full view.
      </p>
      <div className="photo-collection-grid">
        {galleryPhotos.map((photo, index) => (
          <button
            key={photo.id}
            className="collection-photo"
            aria-label={`Open ${photo.title}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(index);
            }}
          >
            <Image
              src={photo.src}
              alt={photo.title}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
            />
            <span>
              {photo.title}
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="gallery-dialog collection-dialog"
        aria-labelledby="collection-photo-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {active && (
          <div className="lightbox-content">
            <button
              className="lightbox-close"
              aria-label="Close photo"
              onClick={close}
            >
              <X />
            </button>
            <Image
              src={active.src}
              alt={`${active.title}, full view`}
              width={active.width}
              height={active.height}
              sizes="(max-width: 820px) 100vw, 820px"
            />
            <div className="collection-controls">
              <button
                className="button"
                aria-label="Previous photo"
                onClick={() => move(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <div aria-live="polite">
                <h3 id="collection-photo-title">{active.title}</h3>
                <p>
                  {selected! + 1} / {galleryPhotos.length}
                </p>
              </div>
              <button
                className="button"
                aria-label="Next photo"
                onClick={() => move(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
