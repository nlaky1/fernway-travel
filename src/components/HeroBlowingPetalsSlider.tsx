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

// All background images use true 16:9 landscape ratios (w=1600&h=900) so nothing ever stretches or distorts.
export const LOCATION_SLIDES: LocationSlide[] = [
  {
    id: "pachmarhi",
    slug: "pachmarhi-women-trip",
    name: "Pachmarhi",
    photoUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Misty green forest valley landscape inspired by Pachmarhi, Satpura hills",
  },
  {
    id: "gandhi-sagar",
    slug: "gandhi-sagar-women-trip",
    name: "Gandhi Sagar",
    photoUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Serene lakeside water and forested hills reflecting morning light",
  },
  {
    id: "goa",
    slug: "goa-women-group-trip",
    name: "Goa",
    photoUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Palm-lined coastal beach view in Goa at golden hour",
  },
  {
    id: "vietnam",
    slug: "vietnam-women-group-tour",
    name: "Vietnam",
    photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Emerald limestone karsts and calm waters of Halong Bay, Vietnam",
  },
  {
    id: "chanderi",
    slug: "chanderi-women-heritage-trip",
    name: "Chanderi",
    photoUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Warm sandstone heritage architecture in Madhya Pradesh style",
  },
  {
    id: "ujjain",
    slug: "ujjain-women-trip",
    name: "Ujjain",
    photoUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Serene temple ghats and warm evening glow along the river",
  },
  {
    id: "maheshwar",
    slug: "maheshwar-women-trip",
    name: "Maheshwar",
    photoUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&h=900&q=80",
    alt: "Timeless Indian riverside fort bathed in soft golden light",
  },
];

const DWELL_TIME_MS = 6000;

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
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % LOCATION_SLIDES.length);
    }, DWELL_TIME_MS);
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
      aria-label="Fernway hero and featured destinations"
      className="relative w-full overflow-hidden bg-ivory-100 text-fern-950 pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-16"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. BACKGROUND DESTINATION SLIDER (Soft Sunlit Ivory Veil) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {LOCATION_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-45" : "opacity-0"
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

        {/* Warm Editorial Ivory Wash — keeps the background photo visible yet calm & readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-ivory-100/75 via-ivory-100/45 to-ivory-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory-100/65 via-ivory-100/25 to-ivory-100/65" />
      </div>

      {/* 2. DELICATE BLOWING PETAL PHYSICS OVERLAY (subtle behind crisp foreground) */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-65">
        <BlowingPetalCanvas ref={petalCanvasRef} windIntensity={0.85} isStaticAmbient={true} />
      </div>

      {/* 3. FOREGROUND: BALANCED EDITORIAL GRID WITH GENEROUS WHITESPACE */}
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center max-w-6xl mx-auto">
          {/* LEFT: Iconic Girl Blowing Petals (True Landscape Aspect Ratio — ZERO Stretch) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gold-500/40 bg-white p-1.5 shadow-xl shadow-fern-950/10">
                <img
                  src="/brand/woman_blowing_petals.webp"
                  alt="Woman gently blowing golden petals and ferns in warm sunlight — Fernway"
                  fetchPriority="high"
                  className="h-full w-full rounded-[20px] object-cover object-center"
                />
              </div>

              {/* Clean bar: destination link primary on right, subtle breeze trigger on left */}
              <div className="mt-3 flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-fern-800 hover:text-gold-700 transition-colors cursor-pointer py-1.5 px-2"
                >
                  <Wind className="h-3.5 w-3.5 text-gold-700" />
                  <span>Blow Petals</span>
                </button>

                <Link
                  href={`/trips/${currentSlide.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-white/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-fern-950 shadow-sm hover:bg-gold-500 transition-colors"
                >
                  <span>{currentSlide.name}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean, Minimal Editorial Copy & Whitespace */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-5 sm:space-y-6">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
              Women-Only Group Trips • From Bhopal
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[58px] font-normal leading-[1.08] tracking-tight text-fern-950">
              <span className="block whitespace-nowrap">Travel Freely.</span>
              <span className="block italic font-light text-gold-700 whitespace-nowrap">
                Travel Safely.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-fern-800 font-light leading-relaxed max-w-md mx-auto lg:mx-0">
              Intimate small-group journeys of 8 to 20 women across Madhya Pradesh, India &amp; beyond.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href="/journeys"
                className="inline-flex items-center gap-2 rounded-full bg-fern-900 px-7 py-3 text-sm font-semibold text-ivory-100 shadow-md hover:bg-fern-800 transition-colors"
              >
                <span>Explore Journeys</span>
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full border border-fern-900/25 bg-white/80 px-6 py-3 text-sm font-medium text-fern-950 hover:bg-white hover:border-gold-500/60 transition-colors"
              >
                <span>Register</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4. MINIMAL BOTTOM SLIDER CONTROLS (accessible tap targets) */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous destination"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-fern-900/20 bg-white/85 text-fern-900 hover:bg-gold-500 hover:border-gold-500 transition-colors cursor-pointer shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-0.5" role="tablist" aria-label="Background destination slides">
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
                      isActive
                        ? "w-7 bg-fern-900"
                        : "w-2 bg-fern-900/30 hover:bg-fern-900/55"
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-fern-900/20 bg-white/85 text-fern-900 hover:bg-gold-500 hover:border-gold-500 transition-colors cursor-pointer shadow-sm"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
