"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Keyboard navigation for Level 1 image
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (images.length <= 1) return;
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      }
    },
    [images.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (images.length === 0) {
    return (
      <div className="relative aspect-[3/4] w-full bg-stone flex flex-col items-center justify-center p-8 text-graphite text-[13px] border border-smoke">
        <span className="font-sans text-[24px] font-bold text-carbon/20 uppercase tracking-[0.2em] select-none">
          EQUALS
        </span>
        <span className="mt-2 text-ash-gray">No photograph available</span>
      </div>
    );
  }

  const activeImage = images[selectedIndex] || images[0];

  const goToPrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* ─────────────────────────────────────────────────────────────
          1ST LAYER: Primary Main Image Stage
          ───────────────────────────────────────────────────────────── */}
      <div
        className="relative w-full h-[1000px] bg-stone overflow-hidden border border-smoke group select-none min-h-[320px]"
        tabIndex={0}
        role="region"
        aria-label={`${productName} image viewer`}
      >
        

          <Image
            src={activeImage.image_url}
            alt={`${productName} main view`}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        {/* Level 1 Navigation Chevrons (shown on hover if >1 image) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-paper/90 hover:bg-carbon text-carbon hover:text-paper border border-smoke flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 backdrop-blur-sm z-10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-paper/90 hover:bg-carbon text-carbon hover:text-paper border border-smoke flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 backdrop-blur-sm z-10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {/* Minimalist Index Counter Badge */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-paper/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-regular tracking-[0.2em] text-carbon border border-smoke uppercase z-10 pointer-events-none">
            {String(selectedIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2ND LAYER: Flex-Row of Other Images (Thumbnails)
          Clicking any thumbnail changes the 1st layer image immediately
          ───────────────────────────────────────────────────────────── */}
      {images.length > 1 && (
        <div className="w-full">
          <div
            role="tablist"
            aria-label="Product thumbnails"
            className="flex flex-row items-center gap-3 overflow-x-auto pb-2 pt-0.5 scrollbar-none snap-x snap-mandatory"
          >
            {images.map((img, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={img.id || idx}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View photo ${idx + 1} of ${images.length}`}
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex-shrink-0 cursor-pointer snap-start p-0 bg-transparent border-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-carbon focus-visible:ring-offset-2 transition-opacity ${
                    isSelected ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <div
                    className={`relative w-[75px] h-[100px] sm:w-[84px] sm:h-[112px] bg-stone overflow-hidden border transition-all duration-200 ${
                      isSelected
                        ? "border-carbon ring-1 ring-carbon"
                        : "border-smoke hover:border-graphite"
                    }`}
                  >
                    <Image
                      src={img.image_url}
                      alt={`${productName} thumbnail ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 20vw, 10vw"
                      className="object-cover"
                    />
                    {isSelected && (
                      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-carbon" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
