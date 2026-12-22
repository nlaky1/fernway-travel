"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export interface LocationSlide {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  stateOrCountry: string;
  tagline: string;
  dates: string;
  photoUrl: string;
  alt: string;
}

export const LOCATION_SLIDES: LocationSlide[] = [
  {
    id: "pachmarhi",
    slug: "pachmarhi-women-trip",
    name: "Pachmarhi",
    shortName: "Pachmarhi",
    stateOrCountry: "Madhya Pradesh • From Bhopal",
    tagline: "Queen of Satpura, waterfalls & MPT Amaltas",
    dates: "7 – 9 Jan 2027",
    photoUrl: "/real-travelers/pachmarhi_mpt_cottage.webp",
    alt: "Pachmarhi MPT Amaltas heritage cottage surrounded by lush Satpura trees",
  },
  {
    id: "gandhi-sagar",
    slug: "gandhi-sagar-women-trip",
    name: "Gandhi Sagar",
    shortName: "Gandhi Sagar",
    stateOrCountry: "Madhya Pradesh • From Bhopal",
    tagline: "Quiet backwaters, ancient rock art & lakeside calm",
    dates: "19 – 22 Jan 2027",
    photoUrl: "/real-travelers/gandhisagar_mpt_resort_poster.webp",
    alt: "Gandhi Sagar tranquil backwaters and MPT forest resort",
  },
  {
    id: "goa",
    slug: "goa-women-group-trip",
    name: "Goa Coastal",
    shortName: "Goa",
    stateOrCountry: "West Coast, India",
    tagline: "Latin quarters, quiet coves & sunset sails",
    dates: "15 – 19 Feb 2027",
    photoUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=80",
    alt: "Palm-lined coastal beach view in Goa at golden hour",
  },
  {
    id: "vietnam",
    slug: "vietnam-women-group-tour",
    name: "Vietnam Heritage",
    shortName: "Vietnam",
    stateOrCountry: "Southeast Asia",
    tagline: "Halong emerald karsts, lantern alleys & slow mornings",
    dates: "14 – 20 Mar 2027",
    photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    alt: "Emerald limestone karsts and calm waters of Halong Bay, Vietnam",
  },
  {
    id: "chanderi",
    slug: "chanderi-women-heritage-trip",
    name: "Chanderi",
    shortName: "Chanderi",
    stateOrCountry: "Madhya Pradesh • From Bhopal",
    tagline: "Royal forts, stepwells & master handloom silk",
    dates: "Upcoming 2027 • From Bhopal",
    photoUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
    alt: "Historic heritage architecture and warm sandstone walls in India",
  },
  {
    id: "ujjain",
    slug: "ujjain-women-spiritual-trip",
    name: "Ujjain",
    shortName: "Ujjain",
    stateOrCountry: "Madhya Pradesh • From Bhopal",
    tagline: "Sacred Mahakal Lok & evening Shipra Ghat aarti",
    dates: "Upcoming 2027 • From Bhopal",
    photoUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&q=80",
    alt: "Serene temple ghats and warm evening light by the river",
  },
  {
    id: "maheshwar",
    slug: "maheshwar-women-heritage-trip",
    name: "Maheshwar",
    shortName: "Maheshwar",
    stateOrCountry: "Madhya Pradesh • From Bhopal",
    tagline: "Ahilya Fort, Narmada sunset boats & Maheshwari looms",
    dates: "Upcoming 2027 • From Bhopal",
    photoUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
    alt: "Timeless Indian riverside fort and warm sunset glow",
  },
];

const DWELL_TIME_MS = 6500;

export default function HeroBlowingPetalsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = LOCATION_SLIDES[currentIndex];

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % LOCATION_SLIDES.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + LOCATION_SLIDES.length) % LOCATION_SLIDES.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setTimeout(goNext, DWELL_TIME_MS);
    return () => clearTimeout(timer);
  }, [isAutoPlaying, currentIndex]);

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
      aria-label="Featured Fernway journeys carousel"
      className="relative min-h-[86svh] sm:min-h-[90vh] w-full overflow-hidden bg-fern-950 text-ivory-100 flex flex-col justify-end pt-28 sm:pt-32"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Minimalistic Cross-Fade Image Layer */}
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
                className={`h-full w-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Clean Editorial Scrim Gradients (calm, high-contrast legibility) */}
        <div className="absolute inset-0 bg-gradient-to-t from-fern-950/90 via-fern-950/35 to-fern-950/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-fern-950/80 via-fern-950/30 to-transparent" />
      </div>

      {/* Subtle Desktop Prev / Next Arrows */}
      <div className="hidden md:flex items-center justify-between absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 lg:px-10 z-20 pointer-events-none">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous destination"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-fern-950/30 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next destination"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-fern-950/30 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Foreground Minimal Editorial Copy */}
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative z-10 pb-8 sm:pb-12">
        <div className="max-w-2xl space-y-4 sm:space-y-5">
          {/* Calm Eyebrow */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-gold-300">
            <span>Women-Only Group Trips</span>
            <span aria-hidden="true" className="text-gold-400/70">•</span>
            <span>From Bhopal</span>
          </div>

          {/* Primary Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-white">
            Travel Freely.{" "}
            <span className="italic font-light text-gold-200">Travel Safely.</span>
          </h1>

          {/* Active Destination One-Line Descriptor */}
          <div className="space-y-1.5 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-ivory-200/95">
              <span className="font-mono text-gold-300 font-semibold">
                {String(currentIndex + 1).padStart(2, "0")} / {String(LOCATION_SLIDES.length).padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="text-white/40">—</span>
              <span className="font-semibold text-white">{currentSlide.name}</span>
              <span aria-hidden="true" className="text-white/40">•</span>
              <span>{currentSlide.dates}</span>
            </div>
            <p className="text-sm sm:text-base text-ivory-100/90 font-light max-w-xl leading-relaxed">
              {currentSlide.tagline}. Intimate cohorts of 8 to 20 women.
            </p>
          </div>

          {/* Two Clean CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold text-fern-950 shadow-lg hover:bg-gold-400 transition-colors"
            >
              <span>Explore Journeys</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={`/trips/${currentSlide.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-xs sm:text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <span>View {currentSlide.shortName}</span>
            </Link>
          </div>
        </div>

        {/* Minimalistic Bottom Carousel Selector Rail */}
        <div className="mt-10 sm:mt-14 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-1 flex-1">
            {LOCATION_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Show ${slide.name} slide`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex flex-col items-start gap-2 flex-shrink-0 cursor-pointer text-left"
                >
                  <span
                    className={`block h-[2px] w-10 sm:w-14 rounded-full transition-all duration-500 ${
                      isActive
                        ? "bg-gold-400"
                        : "bg-white/25 group-hover:bg-white/50"
                    }`}
                  />
                  <span
                    className={`text-[11px] sm:text-xs tracking-wider uppercase transition-colors ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-ivory-200/65 group-hover:text-white"
                    }`}
                  >
                    {slide.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
            className="hidden sm:flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/25 text-ivory-200 hover:text-white hover:border-white/50 transition-colors cursor-pointer"
          >
            {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>
        </div>
      </div>
    </section>
  );
}
