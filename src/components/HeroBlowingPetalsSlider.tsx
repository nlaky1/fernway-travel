"use client";

import React, { useState, useEffect, useRef } from "react";
import BlowingPetalCanvas, { BlowingPetalCanvasHandle } from "./BlowingPetalCanvas";
import SoundscapePlayer from "./SoundscapePlayer";
import LeadCaptureModal from "./LeadCaptureModal";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";
import {
  Compass,
  MapPin,
  Sparkles,
  ArrowRight,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Wind,
  CheckCircle2,
  Pause,
  Play,
  Gift,
} from "lucide-react";

export interface LocationSlide {
  id: string;
  name: string;
  stateOrCountry: string;
  tagline: string;
  description: string;
  dates: string;
  price: string;
  deposit: string;
  seatsLeft: number;
  temperature: string;
  vibe: string;
  photoUrl: string;
  highlights: string[];
}

export const LOCATION_SLIDES: LocationSlide[] = [
  {
    id: "kashmir",
    name: "Kashmir Paradise",
    stateOrCountry: "Himalayas, India",
    tagline: "Shikaras, Saffron Valleys & Pine Serenity",
    description:
      "Dawn floating flower markets on Dal Lake, hand-carved cedarwood heritage houseboats, and alpine meadow horse trails in Pahalgam.",
    dates: "May 10 – 15, 2026",
    price: "₹39,500",
    deposit: "₹10,000",
    seatsLeft: 6,
    temperature: "15°C • Crisp Mountain Air",
    vibe: "Floating lake markets, cedar heritage houseboats & pine meadows",
    photoUrl: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=70",
    highlights: ["Dal Lake Luxury Houseboat", "Pahalgam Betaab Valley Walk", "Pampore Saffron High Tea", "Sunset Shikara Cruise"],
  },
  {
    id: "meghalaya",
    name: "Meghalaya Living Cascades",
    stateOrCountry: "Northeast India",
    tagline: "The Living Mist & Sacred Cascades",
    description:
      "Trek through ancient rainforest canopies, stand beneath Nohkalikai Falls, and swim in the crystal-glass waters of the Umngot River.",
    dates: "April 18 – 23, 2026",
    price: "₹36,500",
    deposit: "₹8,000",
    seatsLeft: 4,
    temperature: "19°C • Misty Rainforest",
    vibe: "Rainforest canopy, double-decker living root bridges & glass riverboats",
    photoUrl: "https://images.unsplash.com/photo-1626014303757-6466336e4f3a?auto=format&fit=crop&w=1200&q=70",
    highlights: ["Double Decker Living Root Bridge", "Wei Sawdong 3-Tier Falls", "Dawki Transparent Waters", "Private Khasi Dinner"],
  },
  {
    id: "spiti",
    name: "Spiti Valley High Passes",
    stateOrCountry: "Himachal Himalayas",
    tagline: "Ancient Monasteries & Stargazing Silence",
    description:
      "Cross the Kunzum Pass, visit the thousand-year-old Key Monastery, and sleep beneath an unpolluted ceiling of billions of stars in Kaza.",
    dates: "July 14 – 21, 2026",
    price: "₹38,000",
    deposit: "₹10,000",
    seatsLeft: 5,
    temperature: "14°C • High Altitude Breeze",
    vibe: "Monastery prayer bells, fossil villages & crystal Himalayan skies",
    photoUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=70",
    highlights: ["Key Monastery Dawn Chants", "Chandratal Crescent Lake", "Hikkim Highest Post Office", "Private Stargazing Camp"],
  },
  {
    id: "rajasthan",
    name: "Royal Rajasthan",
    stateOrCountry: "Western India",
    tagline: "Palaces, Golden Dunes & Desert Glamour",
    description:
      "Amber sandstone citadels, private palace rooftop dining, starlit luxury desert glamping at Sam Dunes, and folk music soirées.",
    dates: "November 12 – 18, 2026",
    price: "₹46,000",
    deposit: "₹12,000",
    seatsLeft: 5,
    temperature: "26°C • Golden Sunset",
    vibe: "Sandstone havelis, luxury desert glamping & private royal high tea",
    photoUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=70",
    highlights: ["Jaisalmer Fort Private Walk", "Sam Sand Dunes Royal Glamping", "Jodhpur Blue City Rooftops", "Campfire Kalbelia Dance"],
  },
  {
    id: "bali",
    name: "Bali Sanctuary",
    stateOrCountry: "Indonesia",
    tagline: "Emerald Terraces, Bamboo Retreats & Ocean Soul",
    description:
      "Tegallalang terraced rice paddies, sound healing at the Pyramids of Chi, private pool eco-villas in Ubud, and Uluwatu clifftop sunsets.",
    dates: "June 20 – 26, 2026",
    price: "₹64,000",
    deposit: "₹15,000",
    seatsLeft: 3,
    temperature: "27°C • Tropical Sun",
    vibe: "Private pool villas, organic herbal spas & Indian Ocean dusk",
    photoUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=70",
    highlights: ["Ubud Sacred Sanctuary", "Sound Bath at Pyramids of Chi", "Private Luxury Pool Villa", "Jimbaran Beach Dinner"],
  },
  {
    id: "vietnam",
    name: "Vietnam Heritage",
    stateOrCountry: "Southeast Asia",
    tagline: "Halong Karsts, Silk Lanterns & French Boutiques",
    description:
      "Overnight 5★ suite cruise among emerald karst towers in Halong Bay, and candlelit strolls through ancient Hoi An canal bridges.",
    dates: "September 08 – 14, 2026",
    price: "₹72,000",
    deposit: "₹15,000",
    seatsLeft: 4,
    temperature: "25°C • Lantern Glow",
    vibe: "Luxury Halong cruise suites & lantern-lit ancient canal walks",
    photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=70",
    highlights: ["Halong Bay Luxury Suite Cruise", "Hoi An Silk Tailoring Walk", "Ba Na Hills Golden Bridge", "Hanoi Old Quarter"],
  },
];

export default function HeroBlowingPetalsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isBlowing, setIsBlowing] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const petalCanvasRef = useRef<BlowingPetalCanvasHandle | null>(null);

  const currentSlide = LOCATION_SLIDES[currentIndex];
  const DWELL_TIME_MS = 6500;

  // Trigger the blowing gust animation and advance slide
  const triggerKissBreeze = (targetIndex?: number, openLeadModal = false) => {
    setIsBlowing(true);

    // Trigger physical petal and fern gust across full screen
    if (petalCanvasRef.current) {
      petalCanvasRef.current.triggerBlowGust();
    }

    if (openLeadModal) {
      setTimeout(() => {
        setIsLeadModalOpen(true);
      }, 350);
    }

    setTimeout(() => {
      if (targetIndex !== undefined) {
        setCurrentIndex(targetIndex);
      } else if (!openLeadModal) {
        setCurrentIndex((prev) => (prev + 1) % LOCATION_SLIDES.length);
      }
      setIsBlowing(false);
    }, 280);
  };

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + LOCATION_SLIDES.length) % LOCATION_SLIDES.length;
    triggerKissBreeze(nextIdx);
  };

  const handleNext = () => {
    triggerKissBreeze();
  };

  // High-performance single-timer slide rotation (eliminates 1,200 redundant React renders/min)
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setTimeout(() => {
      triggerKissBreeze();
    }, DWELL_TIME_MS);

    return () => clearTimeout(timer);
  }, [isAutoPlaying, currentIndex]);

  return (
    <>
      <section className="relative min-h-[96vh] lg:min-h-screen w-full overflow-hidden bg-ivory-100 text-fern-950 flex flex-col justify-between pt-24 sm:pt-32 lg:pt-36 pb-6 sm:pb-10 transition-colors duration-700">
        {/* 
          ========================================================================
          1. THE FULL BLEED BACKGROUND SLIDER (Sun-Drenched Panoramas)
          ========================================================================
        */}
        <div className="absolute inset-0 z-0">
          {LOCATION_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              style={{ backgroundImage: `url(${slide.photoUrl})` }}
            >
              {/* Lighter Theme Warm Ivory Editorial Overlays (GPU-friendly, no heavy blend modes) */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/90 to-[#FAF7F2]/45 lg:via-[#FAF7F2]/85 lg:to-[#FAF7F2]/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-[#FAF7F2]/50" />
              <div className="absolute inset-0 bg-[#F6F1E7]/25" />
            </div>
          ))}
        </div>

        {/* 
          ========================================================================
          2. BOTANICAL PETAL CANVAS (Static Ambient Petals + Blow-on-Click Burst)
          ========================================================================
        */}
        <BlowingPetalCanvas ref={petalCanvasRef} windIntensity={1.2} isStaticAmbient={true} />

        {/* 
          ========================================================================
          3. HERO MAIN STAGE: Woman Blowing Petals + Editorial Content & Boarding Pass
          ========================================================================
        */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 my-auto">
          {/* Mobile-Only Top Hook: Headline & Category Tag (visible on <lg only) */}
          <div className="lg:hidden flex flex-col items-center text-center px-2 mb-3.5 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-fern-800 shadow-sm">
              <span className="flex h-1.5 w-1.5 rounded-full bg-gold-500 animate-pulse" />
              <span>Curated Women-Only Travel Collective</span>
              <span className="text-gold-500">✦</span>
              <span className="text-fern-600 font-normal">Max 14</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-normal leading-[1.14] tracking-tight text-fern-950">
              Travel Freely.{" "}
              <span className="italic font-light text-gold-600">Travel Safely.</span>{" "}
              Travel in Style.
            </h1>

            <p className="text-[11px] sm:text-xs text-fern-800/85 font-light max-w-sm leading-relaxed">
              Thoughtfully curated boutique journeys for women who’d rather not put their dreams on hold. Small sisterhood cohorts of 8 to 14.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
            
            {/* The Woman Blowing Ferns & Petals */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
              <div className="relative group">
                {/* Outer Golden Aura Glow */}
                <div
                  className={`absolute -inset-3 rounded-full bg-gradient-to-tr from-gold-500/30 to-sage-400/30 blur-2xl transition-all duration-700 ${
                    isBlowing ? "opacity-100 scale-110" : "opacity-50 scale-100"
                  }`}
                />

                {/* Luxury Archway Cameo with Gold Foil Rim */}
                <div className="relative w-44 sm:w-64 md:w-80 h-56 sm:h-80 md:h-96 rounded-t-full rounded-b-3xl overflow-hidden border-2 border-gold-400/80 shadow-2xl cut-paper-3 bg-white/60 backdrop-blur-sm">
                  <img
                    src="/brand/woman_blowing_petals.webp"
                    alt="Woman gently blowing ferns and petals into the horizon"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className={`h-full w-full object-cover object-top transition-transform duration-700 ${
                      isBlowing ? "scale-105" : "group-hover:scale-102"
                    }`}
                  />

                  {/* Soft gradient bottom vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ivory-100/90 via-transparent to-transparent opacity-80" />

                  {/* Interactive Button: Blow Petals & Discover */}
                  <div className="absolute bottom-2.5 sm:bottom-4 left-2.5 right-2.5 sm:left-3 sm:right-3 text-center">
                    <button
                      onClick={() => triggerKissBreeze(undefined, true)}
                      className="group/btn relative inline-flex items-center gap-1 sm:gap-2 rounded-full bg-gold-500 px-3 sm:px-4 py-1.5 sm:py-2.5 text-[10px] sm:text-xs font-semibold text-fern-950 shadow-lg hover:bg-gold-400 active:scale-95 transition-all border border-gold-300 cursor-pointer"
                      title="Blow Petals & Discover Curated Journeys"
                    >
                      <Wind className="h-3 w-3 sm:h-4 sm:w-4 animate-spin text-fern-900" />
                      <span>Blow Petals &amp; Discover</span>
                      <span className="text-fern-950 font-bold">✦</span>
                    </button>
                  </div>
                </div>

                {/* Reassuring Sisterhood Tag */}
                <div className="mt-2.5 sm:mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs text-fern-800 border border-gold-500/30 shadow-sm">
                  <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-500 flex-shrink-0" />
                  <span className="font-medium">Solo, Not Alone • Small Cohorts of 8 to 14</span>
                </div>
              </div>
            </div>

            {/* Desktop Headline & Floating Destination Boarding Pass */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-3.5 sm:space-y-6">
              {/* Desktop-Only Category Tag & Headline */}
              <div className="hidden lg:flex flex-col items-start space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-white/90 px-3.5 sm:px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-fern-800 backdrop-blur-md shadow-sm">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-gold-500 animate-pulse" />
                  <span>Curated Women-Only Travel Collective</span>
                  <span className="text-gold-500">✦</span>
                  <span className="text-fern-600 font-normal">Max 14 Guests</span>
                </div>

                <h1 className="font-serif text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-fern-950">
                  Travel Freely. <br />
                  <span className="italic font-light text-gold-600">Travel Safely.</span>{" "}
                  Travel in Style.
                </h1>

                <p className="text-sm lg:text-base text-fern-800/90 font-light max-w-xl leading-relaxed">
                  Thoughtfully curated journeys for women who’d rather not put their dreams on hold. 
                  Handpicked boutique stays, certified female tour leaders, and small sisterhood cohorts of 8 to 14.
                </p>
              </div>

              {/* FLOATING LOCATION BOARDING PASS */}
              <div className="w-full max-w-xl rounded-2xl bg-white/95 backdrop-blur-xl border border-gold-500/30 p-3.5 sm:p-6 shadow-2xl cut-paper-2 text-fern-950">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-500/15 pb-2.5 sm:pb-3 mb-2.5 sm:mb-3">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-gold-700 font-semibold">
                    <MapPin className="h-3.5 w-3.5 text-gold-600" />
                    <span>{currentSlide.name}</span>
                    <span className="text-fern-300">•</span>
                    <span className="truncate max-w-[130px] sm:max-w-none">{currentSlide.stateOrCountry}</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="rounded-full bg-sage-100 text-sage-800 px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium border border-sage-200">
                      {currentSlide.temperature}
                    </span>
                    <SoundscapePlayer destinationName={currentSlide.name} />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-lg sm:text-2xl font-medium text-fern-950">
                    {currentSlide.tagline}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-fern-700 font-light leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {currentSlide.description}
                  </p>
                </div>

                {/* Highlights tags */}
                <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-1 sm:gap-1.5">
                  {currentSlide.highlights.slice(0, 3).map((h, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 rounded-full bg-ivory-100/90 px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-fern-800 border border-gold-500/20"
                    >
                      <CheckCircle2 className="h-3 w-3 text-gold-600 flex-shrink-0" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>

                {/* Pricing, Seats & CTAs - Stacked & Touch-Friendly on Mobile */}
                <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-gold-500/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <span className="text-[10px] text-fern-600 uppercase tracking-wider block font-medium">
                      All-Inclusive Package • {currentSlide.dates}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-xl sm:text-2xl font-bold text-fern-950">
                        {currentSlide.price}
                      </span>
                      <span className="rounded-full bg-gold-100 text-gold-800 px-2 sm:px-2.5 py-0.5 text-[10px] font-semibold border border-gold-300">
                        Only {currentSlide.seatsLeft} spots left
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => triggerKissBreeze(undefined, true)}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-500 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs font-semibold text-fern-950 shadow-md hover:bg-gold-400 transition-all hover:scale-102 border border-gold-300 cursor-pointer"
                    >
                      <Gift className="h-3.5 w-3.5 text-fern-900" />
                      <span>Claim ₹3k Voucher</span>
                    </button>

                    <a
                      href={getWhatsAppLink(`Hi Pallavi, I saw the ${currentSlide.name} journey on Fernway and would love to reserve a seat for ${currentSlide.dates}!`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs font-semibold text-white shadow-md hover:bg-emerald-800 transition-all hover:scale-102"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 
          ========================================================================
          4. BOTTOM DESTINATION SELECTOR BAR & AUTOPLAY PROGRESS
          ========================================================================
        */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-4 sm:pt-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 border-t border-gold-500/20 pt-3 sm:pt-4">
            {/* Destination Navigator Pills - Swipeable horizontally on mobile */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 w-full sm:w-auto">
              {LOCATION_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => triggerKissBreeze(idx)}
                  className={`flex-shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-all font-medium flex items-center gap-1.5 cursor-pointer ${
                    idx === currentIndex
                      ? "bg-fern-900 text-ivory-100 shadow-md border border-gold-500/50 scale-102"
                      : "bg-white/85 text-fern-800 hover:bg-white border border-gold-500/20"
                  }`}
                >
                  <span>{slide.name}</span>
                  {idx === currentIndex && (
                    <span className="flex h-1.5 w-1.5 rounded-full bg-gold-400" />
                  )}
                </button>
              ))}
            </div>

            {/* Slider Controls & Progress Bar */}
            <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 border border-gold-500/30 text-fern-800 hover:bg-gold-500 hover:text-fern-950 transition-colors shadow-sm cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Hardware-accelerated CSS progress bar track */}
                <div className="w-20 sm:w-32 h-1.5 bg-fern-200/50 rounded-full overflow-hidden relative">
                  <div
                    key={currentIndex}
                    className={`h-full w-full bg-gradient-to-r from-gold-500 to-emerald-600 origin-left ${
                      isAutoPlaying ? "hero-progress-fill" : "scale-x-0"
                    }`}
                    style={{
                      animationDuration: `${DWELL_TIME_MS}ms`,
                      animationPlayState: isAutoPlaying ? "running" : "paused",
                    }}
                  />
                </div>

                <button
                  onClick={handleNext}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 border border-gold-500/30 text-fern-800 hover:bg-gold-500 hover:text-fern-950 transition-colors shadow-sm cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 border border-gold-500/30 text-fern-800 hover:bg-gold-500 hover:text-fern-950 transition-colors shadow-sm text-xs cursor-pointer"
                title={isAutoPlaying ? "Pause autoplay" : "Resume autoplay"}
              >
                {isAutoPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lead Capture Modal */}
      <LeadCaptureModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        destinationPref={currentSlide.name}
      />
    </>
  );
}
