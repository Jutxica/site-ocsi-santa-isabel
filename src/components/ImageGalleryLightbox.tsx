"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageGalleryLightboxProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
  featuredFirst?: boolean;
}

function EditorialCaption({ caption }: { caption: string }) {
  const parts = caption.split(" — ");
  if (parts.length >= 2) {
    return (
      <figcaption className="mt-2.5 text-xs sm:text-sm leading-snug text-ink-muted">
        <span className="font-semibold text-forest">{parts[0]}</span>
        <span className="mx-1.5 text-sand-dark">—</span>
        <span>{parts.slice(1).join(" — ")}</span>
      </figcaption>
    );
  }
  return (
    <figcaption className="mt-2.5 text-xs sm:text-sm leading-snug text-ink-muted">
      {caption}
    </figcaption>
  );
}

export function ImageGalleryLightbox({
  images,
  columns = 3,
  featuredFirst = false,
}: ImageGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, images.length]);

  const useEditorialSplit = featuredFirst && images.length >= 3;

  const gridCols =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  const renderFigure = (
    img: GalleryImage,
    idx: number,
    isFeaturedLead = false
  ) => (
    <figure
      key={img.src + idx}
      className={isFeaturedLead ? "flex flex-col h-full" : "flex flex-col"}
    >
      <button
        type="button"
        onClick={() => setActiveIndex(idx)}
        className={`group relative overflow-hidden rounded-xl bg-sand-dark text-left focus:outline-none focus:ring-2 focus:ring-forest cursor-pointer ${
          isFeaturedLead
            ? "aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full"
            : "aspect-[4/3] w-full"
        }`}
      >
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/95 text-forest p-2 rounded-full shadow-sm"
        >
          <Maximize2 className="w-4 h-4" />
        </span>
      </button>
      {img.caption && <EditorialCaption caption={img.caption} />}
    </figure>
  );

  return (
    <>
      {useEditorialSplit ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6">
            {renderFigure(images[0], 0, true)}
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {images.slice(1).map((img, i) => renderFigure(img, i + 1, false))}
          </div>
        </div>
      ) : (
        <div className={`grid ${gridCols} gap-6`}>
          {images.map((img, idx) => renderFigure(img, idx, false))}
        </div>
      )}

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + images.length) % images.length
                  );
                }}
                className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % images.length);
                }}
                className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            {images[activeIndex].caption && (
              <p className="mt-4 text-sm sm:text-base text-white/90 text-center max-w-2xl">
                {images[activeIndex].caption}
              </p>
            )}
            <p className="mt-1 text-xs text-white/50">
              {activeIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
