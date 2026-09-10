"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Banner } from "@/types";

interface HeroBannerProps {
  initialBanners?: Banner[];
}

export default function HeroBanner({ initialBanners = [] }: HeroBannerProps) {
  const [banners, setBanners] = useState<Banner[]>(initialBanners);
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  }, [banners.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  }, [banners.length]);

  // Auto-advance banner every 6 seconds if multiple
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [banners.length, nextSlide]);

  if (banners.length === 0) {
    return null;
  }

  const currentBanner = banners[currentIndex];

  const MediaElement = (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[2.4/1] bg-stone overflow-hidden">
      {currentBanner.media_type === "video" ? (
        <video
          src={currentBanner.media_url}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <Image
          src={currentBanner.media_url}
          alt={currentBanner.title || "EQUALS Collection"}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

    </div>
  );

  return (
    <div className="relative w-full group">
      {currentBanner.target_url ? (
        <Link href={currentBanner.target_url} className="block w-full">
          {MediaElement}
        </Link>
      ) : (
        MediaElement
      )}

      {/* Minimalist Navigation controls if > 1 banner */}
      {banners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            type="button"
            aria-label="Previous Slide"
            className="absolute left-0 top-0 bottom-0 w-12 md:w-16 flex items-center justify-center text-paper opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/10 focus-visible:opacity-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            type="button"
            aria-label="Next Slide"
            className="absolute right-0 top-0 bottom-0 w-12 md:w-16 flex items-center justify-center text-paper opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/10 focus-visible:opacity-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Minimal hairline slide progress indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-[2px] transition-all duration-300 ${
                  currentIndex === index ? "w-8 bg-paper" : "w-3 bg-paper/50 hover:bg-paper/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}