"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Wind } from "lucide-react";
import BlowingPetalCanvas, { BlowingPetalCanvasHandle } from "./BlowingPetalCanvas";

export interface LocationSlide {
  id: string;
  slug: string;
  name: string;
  photoUrl: string;
  alt: string;
}

// True 16:9 landscape photography so every slide renders crisply with zero stretching.
export const LOCATION_SLIDES: LocationSlide[] = [
  {
    id: "pachmarhi",
    slug: "pachmarhi-women-trip",
    name: "Pachmarhi",
    photoUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Misty green forest valley landscape inspired by Pachmarhi, Satpura hills",
  },
  {
    id: "gandhi-sagar",
    slug: "gandhi-sagar-women-trip",
    name: "Gandhi Sagar",
    photoUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Serene lakeside water and forested hills reflecting morning light",
  },
  {
    id: "goa",
    slug: "goa-women-group-trip",
    name: "Goa",
    photoUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Palm-lined coastal beach view in Goa at golden hour",
  },
  {
    id: "vietnam",
    slug: "vietnam-women-group-tour",
    name: "Vietnam",
    photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Emerald limestone karsts and calm waters of Halong Bay, Vietnam",
  },
  {
    id: "chanderi",
    slug: "chanderi-women-heritage-trip",
    name: "Chanderi",
    photoUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Warm sandstone heritage architecture in Madhya Pradesh style",
  },
  {
    id: "ujjain",
    slug: "ujjain-women-trip",
    name: "Ujjain",
    photoUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Serene temple ghats and warm evening glow along the river",
  },
  {
    id: "maheshwar",
    slug: "maheshwar-women-trip",
    name: "Maheshwar",
    photoUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Timeless Indian riverside fort bathed in soft golden light",
  },
];

const DWELL_TIME_MS = 5500;

export default function HeroBlowingPetalsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const petalCanvasRef = useRef<BlowingPetalCanvasHandle | null>(null);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = LOCATION_SLIDES[currentIndex];

  const triggerSlide = (nextIdx: number) => {
    petalCanvasRef.current?.triggerBlowGust();
    setCurrentIndex(nextIdx);
  };

  const goNext = () => {
    triggerSlide((currentIndex + 1) % LOCATION_SLIDES.length);
  };

  const goPrev = () => {
    triggerSlide((currentIndex - 1 + LOCATION_SLIDES.length) % LOCATION_SLIDES.length);
  };

  useEffect(() => {
    // Launch a gentle opening petal breeze right after mount
    const opening = setTimeout(() => {
      petalCanvasRef.current?.triggerBlowGust();
    }, 300);

    const timer = setInterval(() => {
      petalCanvasRef.current?.triggerBlowGust();
      setCurrentIndex((prev) => (prev + 1) % LOCATION_SLIDES.length);
    }, DWELL_TIME_MS);

    return () => {
      clearTimeout(opening);
      clearInterval(timer);
    };
  }, []);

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
      aria-label="Fernway hero destination slider"
      className="relative h-[86svh] sm:h-[90vh] min-h-[560px] max-h-[860px] w-full overflow-hidden bg-fern-950 text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. VIVID FULL-BLEED BACKGROUND IMAGE SLIDER */}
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
                className={`h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Subtle editorial scrim ONLY where text lives so the photo stays rich and vivid */}
        <div className="absolute inset-0 bg-gradient-to-r from-fern-950/70 via-fern-950/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-fern-950/75 via-transparent to-fern-950/20" />
      </div>

      {/* 2. LIVE ANIMATED BLOWING PETALS CANVAS */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <BlowingPetalCanvas ref={petalCanvasRef} windIntensity={1.25} isStaticAmbient={false} />
      </div>

      {/* 3. FOREGROUND: CLEAN LEFT-ALIGNED COPY (leaves center/top view open) */}
      <div className="container mx-auto h-full px-5 sm:px-8 lg:px-12 relative z-20 flex flex-col justify-end pb-28 sm:pb-14">
        <div className="max-w-xl space-y-4 sm:space-y-5 pr-4 sm:pr-0">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 drop-shadow-sm">
            Women-Only Group Trips • From Bhopal
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-white drop-shadow">
            <span className="block whitespace-nowrap">Travel Freely.</span>
            <span className="block italic font-light text-gold-200 whitespace-nowrap">
              Travel Safely.
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold text-fern-950 shadow-lg hover:bg-gold-400 transition-colors"
            >
              <span>Explore Journeys</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={`/trips/${currentSlide.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-black/25 px-5 py-3 text-xs sm:text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <span>{currentSlide.name}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Minimal Bottom-Left Slider Controls */}
          <div className="flex items-center gap-2 pt-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous destination"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/25 text-white hover:bg-white/25 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-0.5" role="tablist" aria-label="Destination slides">
              {LOCATION_SLIDES.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={slide.name}
                    onClick={() => triggerSlide(idx)}
                    className="p-2 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isActive ? "w-6 bg-gold-400" : "w-2 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next destination"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/25 text-white hover:bg-white/25 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. GIRL BLOWING PETALS — ANCHORED AT BOTTOM-RIGHT (never blocks center view) */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Blow petals to see next destination"
        title="Click to blow petals & switch destination"
        className="group absolute bottom-3 right-3 sm:bottom-6 sm:right-8 z-30 flex flex-col items-end gap-1.5 cursor-pointer focus:outline-none"
      >
        <div className="w-28 sm:w-48 lg:w-60 aspect-[16/10] overflow-hidden rounded-2xl border-2 border-gold-400/80 bg-white/95 p-1 shadow-2xl shadow-black/40 transition-transform duration-300 group-hover:scale-[1.03]">
          <img
            src="/brand/woman_blowing_petals.webp"
            alt="Woman blowing petals — click to advance destination slider"
            className="h-full w-full rounded-xl object-cover object-center"
          />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-fern-950/80 border border-gold-400/40 px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-gold-200 backdrop-blur-sm">
          <Wind className="h-3 w-3 text-gold-300" />
          <span>Blow Petals</span>
        </span>
      </button>
    </section>
  );
}
