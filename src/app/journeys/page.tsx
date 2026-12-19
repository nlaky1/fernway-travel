import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import TripShowcase from "@/components/TripShowcase";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Upcoming Women-Only Group Trips 2027 | Fernway",
  description:
    "Explore Fernway's curated small-group women-only departures from Bhopal across Pachmarhi, Gandhi Sagar, Chanderi, Ujjain, Maheshwar, Goa, and Vietnam.",
  alternates: {
    canonical: "https://www.fernway.in/journeys",
  },
};

export default function JourneysPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />

      <div className="flex-1 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-6 space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Journeys", href: "/journeys" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 shadow-sm">
              <Compass className="h-3.5 w-3.5" />
              <span>2026–27 Small-Group Departures</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Curated Women-Only Journeys
            </h1>
            <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
              Intimate cohorts of 8 to 20 women departing from Bhopal across Madhya Pradesh, coastal India, and international heritage destinations. Pricing is shared personally on WhatsApp.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/madhya-pradesh-women-tours"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-white px-4 py-2 text-xs font-semibold text-fern-950 hover:bg-gold-500 transition-colors"
              >
                <span>Explore MP Women Tours Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/match-trip"
                className="inline-flex items-center gap-1.5 rounded-full bg-fern-900 px-4 py-2 text-xs font-semibold text-ivory-100 hover:bg-fern-800 transition-colors"
              >
                <span>Take the Trip Match Quiz</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
              </Link>
            </div>
          </div>
        </div>

        <TripShowcase />
        <HowItWorks />
      </div>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
