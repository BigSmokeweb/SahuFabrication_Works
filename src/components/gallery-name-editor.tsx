"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Download, Pencil, Check } from "lucide-react";
import { galleryPhotos } from "@/lib/gallery-photos";

const storageKey = "sahu-gallery-photo-names-v1";
const changeEvent = "sahu-gallery-names-changed";
const validIds = new Set<string>(galleryPhotos.map((photo) => photo.id));

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

function parseDraft(raw: string): Record<string, string> {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value)
        .filter(([id, name]) => validIds.has(id) && typeof name === "string")
        .map(([id, name]) => [id, (name as string).slice(0, 100)]),
    );
  } catch {
    return {};
  }
}

export function useGalleryNameDraft() {
  const saved = useSyncExternalStore(subscribe, getSnapshot, () => "");
  const [unsaved, setUnsaved] = useState<string | null>(null);
  const names = useMemo(() => parseDraft(unsaved ?? saved), [saved, unsaved]);

  function rename(id: string, name: string) {
    const next = JSON.stringify({ ...names, [id]: name.slice(0, 100) });
    try {
      window.localStorage.setItem(storageKey, next);
      window.dispatchEvent(new Event(changeEvent));
      setUnsaved(null);
    } catch {
      setUnsaved(next);
    }
  }

  return { names, rename, storageUnavailable: unsaved !== null };
}

export function GalleryNameEditor({
  editing,
  onToggle,
  names,
  storageUnavailable,
}: {
  editing: boolean;
  onToggle: () => void;
  names: Record<string, string>;
  storageUnavailable: boolean;
}) {
  const named = galleryPhotos.filter((photo) => names[photo.id]?.trim()).length;

  function exportNames() {
    const payload = {
      version: 1,
      photos: galleryPhotos.map((photo) => ({
        id: photo.id,
        src: photo.src,
        name: names[photo.id]?.trim() || photo.title,
      })),
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "sahu-gallery-photo-names.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="gallery-name-toolbar">
      <div>
        <strong>Give your photos a name</strong>
        <p>
          {editing
            ? "Type a name below each photo. "
            : "Edit the photo names before we finalise the gallery. "}
          {storageUnavailable
            ? "Browser storage is unavailable. Export your names to keep them."
            : "Your draft stays saved in this browser."}
        </p>
        <span className="gallery-name-progress">
          {named} of {galleryPhotos.length} photos named
        </span>
        <p className="gallery-name-help">
          When you’re finished, export the names so we can apply them to the
          website. Categories and final styling come next.
        </p>
      </div>
      <div className="gallery-name-actions">
        <button
          type="button"
          className="button"
          aria-pressed={editing}
          onClick={onToggle}
        >
          {editing ? (
            <Check size={17} aria-hidden="true" />
          ) : (
            <Pencil size={17} aria-hidden="true" />
          )}
          {editing ? "Done editing" : "Edit photo names"}
        </button>
        <button
          type="button"
          className="button gallery-export-button"
          onClick={exportNames}
          disabled={!named}
        >
          <Download size={17} aria-hidden="true" /> Export names
        </button>
      </div>
    </div>
  );
}
