"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: "meadow-sisterhood",
    name: "Misty Meadow Moments",
    photoUrl: "/real-travelers/meadow_mist_sisterhood.webp",
    alt: "Real Fernway women travelers sharing candid moments in misty green hills",
  },
  {
    id: "tulip-sisters",
    name: "Real Fernway Sisterhood",
    photoUrl: "/real-travelers/kashmir_tulip_sisters.webp",
    alt: "Real Fernway women travelers smiling together in sarees at a blooming tulip garden",
  },
  {
    id: "goa-landscape",
    name: "Goa Coastal",
    photoUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Palm-lined coastal beach landscape in Goa at golden hour",
  },
  {
    id: "pachmarhi-hills",
    name: "Satpura Valley",
    photoUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Misty green forest valley landscape inspired by Pachmarhi, Satpura hills",
  },
  {
    id: "pachmarhi-courtyard",
    name: "MPT Amaltas Stay",
    photoUrl: "/real-travelers/pachmarhi_mpt_courtyard.webp",
    alt: "Lush heritage courtyard stay at MPT Amaltas, Pachmarhi",
  },
  {
    id: "vietnam-landscape",
    name: "Halong Bay, Vietnam",
    photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Emerald limestone karsts and calm waters of Halong Bay, Vietnam",
  },
  {
    id: "resort-terrace",
    name: "Boutique Terrace Views",
    photoUrl: "/real-travelers/resort_terrace_view.webp",
    alt: "Peaceful terrace view from a curated Fernway boutique stay",
  },
  {
    id: "gandhi-sagar-lake",
    name: "Gandhi Sagar Backwaters",
    photoUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&h=900&q=85",
    alt: "Serene lakeside water and forested hills reflecting morning light",
  },
  {
    id: "pachmarhi-suite",
    name: "Curated Boutique Stays",
    photoUrl: "/real-travelers/pachmarhi_mpt_suite.webp",
    alt: "Warm, handpicked boutique suite interior at MPT Amaltas, Pachmarhi",
  },
];

const DWELL_TIME_MS = 4800;

export default function HeroCleanSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const timer = setInterval(goNext, DWELL_TIME_MS);
    return () => clearInterval(timer);
  }, []);

  const scrollBelow = () => {
    const el = document.getElementById("blowing-petals");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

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
      aria-label="Fernway destination showcase"
      className="relative h-[100svh] min-h-[540px] max-h-[920px] w-full overflow-hidden bg-fern-950 text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pure Full-Bleed Image Slider (real traveler & landscape wide photos) */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((slide, idx) => {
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

        {/* Soft even editorial scrim so the tagline is always crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
      </div>

      {/* Subtle Prev / Next Arrows (Desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-black/25 border border-white/30 text-white hover:bg-black/45 transition-colors cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-black/25 border border-white/30 text-white hover:bg-black/45 transition-colors cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* ONLY the Tagline (Centered) */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-16">
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white drop-shadow-md leading-[1.12]">
          <span className="block">Travel Freely.</span>
          <span className="block italic font-light text-gold-200">Travel Safely.</span>
        </h1>
      </div>

      {/* Bottom: Minimal Dots + Scroll Down Button */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-20 flex flex-col items-center gap-4">
        <div className="flex items-center gap-0.5" role="tablist" aria-label="Slider images">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={slide.name}
                onClick={() => setCurrentIndex(idx)}
                className="p-2 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isActive ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={scrollBelow}
          aria-label="Scroll down to explore"
          className="group inline-flex flex-col items-center gap-1 text-white/90 hover:text-gold-200 transition-colors cursor-pointer"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.26em]">Scroll</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-black/20 backdrop-blur-sm group-hover:bg-white/15 transition-colors">
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </span>
        </button>
      </div>
    </section>
  );
}
