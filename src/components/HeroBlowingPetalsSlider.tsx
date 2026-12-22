"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface LocationSlide {
  id: string;
  slug: string;
  name: string;
  photoUrl: string;
  alt: string;
}

export const LOCATION_SLIDES: LocationSlide[] = [
  {
    id: "pachmarhi",
    slug: "pachmarhi-women-trip",
    name: "Pachmarhi",
    photoUrl: "/real-travelers/pachmarhi_mpt_cottage.webp",
    alt: "Pachmarhi MPT Amaltas heritage cottage surrounded by lush Satpura trees",
  },
  {
    id: "gandhi-sagar",
    slug: "gandhi-sagar-women-trip",
    name: "Gandhi Sagar",
    photoUrl: "/real-travelers/gandhisagar_mpt_resort_poster.webp",
    alt: "Gandhi Sagar tranquil backwaters and MPT forest resort",
  },
  {
    id: "goa",
    slug: "goa-women-group-trip",
    name: "Goa",
    photoUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=80",
    alt: "Palm-lined coastal beach view in Goa at golden hour",
  },
  {
    id: "vietnam",
    slug: "vietnam-women-group-tour",
    name: "Vietnam",
    photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    alt: "Emerald limestone karsts and calm waters of Halong Bay, Vietnam",
  },
  {
    id: "chanderi",
    slug: "chanderi-women-heritage-trip",
    name: "Chanderi",
    photoUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
    alt: "Historic heritage architecture and warm sandstone walls in India",
  },
  {
    id: "ujjain",
    slug: "ujjain-women-spiritual-trip",
    name: "Ujjain",
    photoUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&q=80",
    alt: "Serene temple ghats and warm evening light by the river",
  },
  {
    id: "maheshwar",
    slug: "maheshwar-women-heritage-trip",
    name: "Maheshwar",
    photoUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
    alt: "Timeless Indian riverside fort and warm sunset glow",
  },
];

const DWELL_TIME_MS = 5500;

export default function HeroBlowingPetalsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = LOCATION_SLIDES[currentIndex];

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % LOCATION_SLIDES.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + LOCATION_SLIDES.length) % LOCATION_SLIDES.length);
  };

  useEffect(() => {
    const timer = setTimeout(goNext, DWELL_TIME_MS);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      aria-label="Featured Fernway journeys"
      className="relative h-[82svh] sm:h-[88vh] min-h-[520px] w-full overflow-hidden bg-fern-950 text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pure Full-Bleed Image Carousel */}
      <div className="absolute inset-0 z-0">
        {LOCATION_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.photoUrl}
                alt={slide.alt}
                fetchPriority={idx === 0 ? "high" : "auto"}
                loading={idx === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-center"
              />
            </div>
          );
        })}

        {/* Soft bottom scrim so text stays readable without darkening the photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
      </div>

      {/* Minimal Left / Right Arrows (Desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-black/25 text-white/90 hover:bg-black/45 transition-colors cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-black/25 text-white/90 hover:bg-black/45 transition-colors cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Ultra-Minimal Centered Headline & Single CTA */}
      <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-5 pb-14 sm:pb-16">
        <div className="max-w-2xl space-y-5">
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-white drop-shadow-sm">
            Travel Freely. <span className="italic font-light text-gold-200">Travel Safely.</span>
          </h1>

          <div className="flex items-center justify-center gap-3">
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-fern-950 shadow-lg hover:bg-gold-400 transition-colors"
            >
              <span>Explore Journeys</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Simple Minimal Dots */}
        <div className="mt-8 flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
          {LOCATION_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={slide.name}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? "w-7 bg-white" : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Single Subtle Location Name (bottom-right, clickable) */}
      <Link
        href={`/trips/${currentSlide.slug}`}
        className="absolute bottom-5 right-5 z-20 text-[11px] font-medium uppercase tracking-[0.2em] text-white/85 hover:text-gold-300 transition-colors"
      >
        {currentSlide.name}
      </Link>
    </section>
  );
}
