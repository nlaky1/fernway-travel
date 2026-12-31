"use client";

import React, { useState } from "react";
import Link from "next/link";
import LeadCaptureModal from "@/components/LeadCaptureModal";
import { Trip } from "@/lib/tripsData";
import { getWhatsAppLink } from "@/config/site";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Check,
  MessageCircle,
  Send,
  Sparkles,
  HelpCircle,
} from "lucide-react";

export default function TripDetailClient({ trip }: { trip: Trip }) {
  const [isQueryOpen, setIsQueryOpen] = useState(false);

  return (
    <article className="flex-1 pt-28 sm:pt-32 pb-20">
      {/* Hero Banner */}
      <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-fern-950">
        <img
          src={trip.heroImage}
          alt={`${trip.title} — ${trip.imageSourceLabel}`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-fern-950 via-fern-950/50 to-black/30" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative h-full flex flex-col justify-between py-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2 self-start rounded-full bg-white/95 px-4 py-2 text-xs sm:text-sm font-semibold text-fern-950 shadow-md hover:bg-gold-500 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Packages</span>
            </Link>

            <span className="rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-ivory-100 border border-white/20">
              Photo: {trip.imageSourceLabel}
            </span>
          </div>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-gold-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-2">
              <MapPin className="h-4 w-4" />
              <span>{trip.region}</span>
              <span>•</span>
              <span>{trip.duration}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium text-white leading-tight">
              {trip.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 max-w-5xl space-y-8">
        {/* Quick Meta & Attractions Card */}
        <div className="rounded-3xl bg-white border border-gold-500/30 p-5 sm:p-8 shadow-lg space-y-5">
          <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
            {trip.tagline}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-gold-500/20 text-sm text-fern-900">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-5 w-5 text-gold-600 flex-shrink-0" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-fern-600 block font-semibold">
                  Departure Dates
                </span>
                <span className="font-semibold">{trip.dates}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-gold-600 flex-shrink-0" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-fern-600 block font-semibold">
                  Cohort Size
                </span>
                <span className="font-semibold">
                  8–{trip.seatsTotal} Women ({trip.seatsLeft} spots left)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-gold-600 flex-shrink-0" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-fern-600 block font-semibold">
                  Stay Standard
                </span>
                <span className="font-semibold">{trip.stayCategory}</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-gold-700 block mb-2">
              Specific Attractions Covered
            </span>
            <div className="flex flex-wrap gap-2">
              {trip.attractions.map((attr, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-full bg-ivory-100 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-fern-950 border border-gold-500/30"
                >
                  ✦ {attr}
                </span>
              ))}
            </div>
          </div>

          {trip.priceNote ? (
            <p className="text-sm text-fern-900 font-semibold">
              {trip.priceNote}
              <span className="block text-xs text-fern-700 font-medium">Questions? WhatsApp Pallavi on +91 79999 19170.</span>
            </p>
          ) : (
            <p className="text-xs text-fern-700 font-medium">
              *Package pricing is shared personally one-to-one on WhatsApp (+91 79999 19170) or upon query submission.
            </p>
          )}

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-fern-900 px-6 py-3 text-sm font-semibold text-ivory-100 shadow-md hover:bg-fern-800 transition-colors"
            >
              <span>Register for This Trip</span>
            </Link>

            <button
              onClick={() => setIsQueryOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-fern-950 shadow-md hover:bg-gold-400 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Send Query &amp; Get Quote</span>
            </button>

            <a
              href={getWhatsAppLink(
                `Hi Pallavi, I'm viewing the ${trip.title} (${trip.dates}) itinerary on Fernway and would love to know more!`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-800 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Day-by-Day Itinerary */}
        <div className="rounded-3xl bg-white border border-gold-500/25 p-5 sm:p-8 shadow-md">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-fern-950 mb-6 border-b border-gold-500/20 pb-3">
            Day-by-Day Curated Itinerary
          </h2>
          <div className="space-y-4">
            {trip.itinerary.map((day) => (
              <div
                key={day.day}
                className="rounded-2xl bg-ivory-50 p-5 border border-gold-500/20"
              >
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="rounded-full bg-gold-500 text-fern-950 font-bold px-3 py-0.5 text-xs">
                    Day {day.day}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-fern-950">
                    {day.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
                  {day.description}
                </p>
                <p className="text-xs sm:text-sm text-emerald-800 font-semibold mt-3">
                  🏡 Stay: {day.stay}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white p-6 border border-emerald-200 shadow-sm">
            <h2 className="font-serif text-xl font-semibold text-fern-950 mb-3">
              What’s Included
            </h2>
            <ul className="space-y-2.5 text-sm text-fern-900">
              {trip.inclusions.map((inc, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-1" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-6 border border-gold-500/25 shadow-sm">
            <h2 className="font-serif text-xl font-semibold text-fern-950 mb-3">
              Not Included
            </h2>
            <ul className="space-y-2.5 text-sm text-fern-800">
              {trip.exclusions.map((exc, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-gold-600 font-bold">•</span>
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trip-Specific FAQs (Visible HTML matching FAQPage JSON-LD) */}
        {trip.faqs && trip.faqs.length > 0 && (
          <div className="rounded-3xl bg-white border border-gold-500/25 p-5 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-700 mb-2">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-fern-950 mb-5">
              About This Journey
            </h2>
            <div className="space-y-4">
              {trip.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl bg-ivory-50 p-4 sm:p-5 border border-gold-500/20">
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-fern-950">
                    {faq.q}
                  </h3>
                  <p className="mt-1.5 text-sm text-fern-900 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pachmarhi planning guides (internal links) */}
        {trip.id === "pachmarhi" && (
          <nav aria-label="Pachmarhi guides" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-fern-900">
            <span className="font-semibold">Planning guides:</span>
            <Link href="/pachmarhi-trip-from-bhopal" className="underline decoration-gold-500 underline-offset-4">Pachmarhi from Bhopal</Link>
            <Link href="/pachmarhi-in-january" className="underline decoration-gold-500 underline-offset-4">Pachmarhi in January</Link>
            <Link href="/is-pachmarhi-safe-for-women" className="underline decoration-gold-500 underline-offset-4">Is Pachmarhi safe for women?</Link>
            <Link href="/places-to-visit-in-pachmarhi" className="underline decoration-gold-500 underline-offset-4">Places to visit in Pachmarhi</Link>
          </nav>
        )}

        {/* Other Packages Link */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            href="/madhya-pradesh-women-tours"
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-ivory-50 px-6 py-3 text-sm font-semibold text-fern-950 hover:bg-gold-500 transition-colors"
          >
            <span>Madhya Pradesh Women Tours Hub</span>
          </Link>
          <Link
            href="/journeys"
            className="inline-flex items-center gap-2 rounded-full border border-fern-900/30 bg-white px-6 py-3 text-sm font-semibold text-fern-950 hover:bg-fern-900 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Explore All Fernway Packages</span>
          </Link>
        </div>
      </div>

      <LeadCaptureModal
        isOpen={isQueryOpen}
        onClose={() => setIsQueryOpen(false)}
        destinationPref={`${trip.destination} (${trip.dates})`}
      />
    </article>
  );
}
