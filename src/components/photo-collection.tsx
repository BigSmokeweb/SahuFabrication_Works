"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { galleryCategories, galleryPhotos } from "@/lib/gallery-photos";

type WorkFilter = "all" | (typeof galleryCategories)[number]["id"];

export function PhotoCollection() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const visiblePhotos = galleryPhotos.filter(
    (photo) => filter === "all" || photo.category === filter,
  );
  const active = selected === null ? null : visiblePhotos[selected];
  const isOpen = selected !== null;
  const categoryTitle = (category: string) =>
    galleryCategories.find((item) => item.id === category)?.title;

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
        : (current + direction + visiblePhotos.length) % visiblePhotos.length,
    );
  }

  return (
    <section
      className="photo-collection"
      aria-labelledby="photo-collection-title"
    >
      <div className="work-introduction">
        <div>
          <p className="eyebrow">CRAFTED FOR REAL SPACES</p>
          <h2 id="photo-collection-title">
            Made to measure.
            <br />
            <span>Made for everyday life.</span>
          </h2>
        </div>
        <p>
          From shopfront shutters to entrance gates and shaded spaces. Explore a
          selection of our fabrication work, including installation and workshop
          details.
        </p>
      </div>
      <div className="work-filter-bar">
        <div
          className="work-filters"
          role="group"
          aria-label="Filter work photographs"
        >
          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All work
          </button>
          {galleryCategories.map((category) => (
            <button
              type="button"
              key={category.id}
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>
        <p className="work-result-count" role="status">
          {visiblePhotos.length} photographs
        </p>
      </div>
      <div className="photo-collection-grid">
        {visiblePhotos.map((photo, index) => (
          <button
            type="button"
            key={photo.id}
            className="collection-photo"
            data-category={photo.category}
            aria-haspopup="dialog"
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(index);
            }}
          >
            <span className="work-image">
              <Image
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <span className="work-image-open" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </span>
            <span className="work-caption">
              <span className="work-category">
                {categoryTitle(photo.category)}
              </span>
              <span className="work-title">{photo.title}</span>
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
              type="button"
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
              sizes="(max-width: 1000px) 100vw, 1000px"
              loading="eager"
            />
            <div className="collection-controls">
              <button
                type="button"
                className="work-viewer-arrow"
                aria-label="Previous photo"
                onClick={() => move(-1)}
              >
                <ArrowLeft size={20} />
              </button>
              <div aria-live="polite">
                <p className="work-category">
                  {categoryTitle(active.category)}
                </p>
                <h3 id="collection-photo-title">{active.title}</h3>
                <p>
                  {selected! + 1} / {visiblePhotos.length}
                </p>
              </div>
              <button
                type="button"
                className="work-viewer-arrow"
                aria-label="Next photo"
                onClick={() => move(1)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
