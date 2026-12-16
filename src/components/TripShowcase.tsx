"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  MessageCircle,
  Sparkles,
  Send,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import LeadCaptureModal from "./LeadCaptureModal";
import { TRIPS } from "@/lib/tripsData";
import { getWhatsAppLink } from "@/config/site";

export default function TripShowcase() {
  const [queryDestination, setQueryDestination] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollRail = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.min(380, el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section id="trips" className="py-14 sm:py-20 bg-white relative border-b border-gold-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Horizontal Scroll Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700 mb-2">
              <span>✦ All 2026–2027 Tour Packages • Starting Hub: Bhopal ✦</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-950">
              Explore All Curated Packages
            </h2>
            <p className="mt-2 text-sm sm:text-base text-fern-900 leading-relaxed">
              Small cohorts of 8 to 20 women across Madhya Pradesh, Goa, and Vietnam. Select any package to open its full itinerary page or send a query.
            </p>
          </div>

          {/* Desktop/Tablet Scroll Buttons */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <span className="text-xs font-semibold text-fern-800 mr-1 hidden sm:inline">
              {TRIPS.length} Curated Journeys
            </span>
            <button
              onClick={() => scrollRail("left")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 bg-ivory-50 text-fern-950 hover:bg-gold-500 transition-colors shadow-sm cursor-pointer"
              aria-label="Scroll packages left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollRail("right")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 bg-ivory-50 text-fern-950 hover:bg-gold-500 transition-colors shadow-sm cursor-pointer"
              aria-label="Scroll packages right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Smooth Native Horizontal Scrollable Package Rail */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {TRIPS.map((trip) => (
            <div
              key={trip.id}
              className="w-[85vw] sm:w-[350px] lg:w-[370px] flex-shrink-0 snap-start rounded-2xl border border-gold-500/30 bg-ivory-50 overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              {/* Trip Photo Banner with Badges */}
              <Link href={`/trips/${trip.slug}`} className="relative h-48 sm:h-52 w-full overflow-hidden bg-fern-900 block">
                <img
                  src={trip.heroImage}
                  alt={trip.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white border border-white/20">
                    {trip.duration}
                  </span>
                  <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-fern-950 shadow-sm">
                    {trip.seatsLeft} spots left
                  </span>
                </div>

                {/* Bottom Photo Title */}
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <div className="flex items-center gap-1 text-gold-300 text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">{trip.region}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-white tracking-wide leading-snug line-clamp-2">
                    {trip.title}
                  </h3>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-fern-900 leading-relaxed mb-3.5 line-clamp-2">
                    {trip.tagline}
                  </p>

                  {/* Specific Attractions Pills */}
                  <div className="mb-3.5">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-gold-700 block mb-1.5">
                      Attractions:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {trip.attractions.slice(0, 4).map((attr, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-fern-900 border border-gold-500/30"
                        >
                          ✦ {attr}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 py-2.5 border-y border-gold-500/20 text-xs text-fern-900 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-gold-600 flex-shrink-0" />
                      <span className="truncate">{trip.dates}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-gold-600 flex-shrink-0" />
                      <span>8–{trip.seatsTotal} Women</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/trips/${trip.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full border border-fern-900/35 bg-white py-2.5 px-3 text-xs sm:text-sm font-semibold text-fern-950 hover:bg-fern-900 hover:text-white transition-colors"
                    >
                      <span>View Itinerary</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      onClick={() => setQueryDestination(`${trip.destination} (${trip.dates})`)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-500 py-2.5 px-3 text-xs sm:text-sm font-semibold text-fern-950 hover:bg-gold-400 transition-colors cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Query</span>
                    </button>
                  </div>

                  <a
                    href={getWhatsAppLink(
                      `Hi Pallavi, I'd love to enquire about ${trip.title} (${trip.dates})!`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Cohort Note */}
        <div className="mt-8 rounded-2xl bg-ivory-50 border border-gold-500/30 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <Sparkles className="h-5 w-5 text-gold-600 flex-shrink-0 hidden sm:block" />
            <p className="text-sm text-fern-900">
              <strong className="font-semibold text-fern-950">Travelling with a mother, sister, or best friend?</strong> Ask Pallavi about custom women-only dates from Bhopal for Chanderi, Ujjain, or Maheshwar.
            </p>
          </div>
          <button
            onClick={() => setQueryDestination("Pachmarhi, Madhya Pradesh (7 – 9 Jan 2027)")}
            className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full bg-fern-900 text-ivory-100 px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-fern-800 transition-colors cursor-pointer"
          >
            <span>Generate Custom Query</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Query Generation Modal */}
      <LeadCaptureModal
        isOpen={Boolean(queryDestination)}
        onClose={() => setQueryDestination(null)}
        destinationPref={queryDestination || "Pachmarhi, Madhya Pradesh (7 – 9 Jan 2027)"}
      />
    </section>
  );
}
