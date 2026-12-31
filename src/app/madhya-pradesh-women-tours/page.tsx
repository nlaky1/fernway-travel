import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { TRIPS } from "@/lib/tripsData";
import { getWhatsAppLink } from "@/config/site";
import { MapPin, Calendar, Users, ArrowRight, MessageCircle, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Women-Only Tours in Madhya Pradesh from Bhopal | Fernway",
  description:
    "Small, women-only trips across Madhya Pradesh from Bhopal: Pachmarhi, Gandhi Sagar, Chanderi, Ujjain and Maheshwar. Founder-led, 8–20 women.",
  alternates: {
    canonical: "https://www.fernway.in/madhya-pradesh-women-tours",
  },
  openGraph: {
    title: "Women-Only Tours in Madhya Pradesh from Bhopal | Fernway",
    description:
      "Small, women-only trips across Madhya Pradesh from Bhopal: Pachmarhi, Gandhi Sagar, Chanderi, Ujjain and Maheshwar.",
    url: "https://www.fernway.in/madhya-pradesh-women-tours",
  },
};

export default function MadhyaPradeshHubPage() {
  const mpTrips = TRIPS.filter((t) =>
    ["pachmarhi", "gandhi-sagar", "chanderi", "ujjain", "maheshwar"].includes(t.id)
  );

  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />

      <section className="flex-1 pt-32 sm:pt-36 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-fern-900 shadow-sm mb-3">
              <MapPin className="h-3.5 w-3.5 text-gold-600" />
              <span>Starting Hub: Bhopal, Madhya Pradesh</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Women-Only Tours Across{" "}
              <span className="italic font-light text-gold-600">Madhya Pradesh</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-fern-900 leading-relaxed">
              Departing together from Bhopal in small cohorts of 8 to 20 women, explore Satpura’s mist in Pachmarhi (MPT Amaltas), Gandhi Sagar backwaters, Chanderi’s silk looms, Ujjain’s Mahakal Lok, and Maheshwar’s Narmada ghats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mpTrips.map((trip) => (
              <div
                key={trip.id}
                className="rounded-2xl border border-gold-500/30 bg-white overflow-hidden shadow-md flex flex-col justify-between"
              >
                <Link href={`/trips/${trip.slug}`} className="relative h-52 w-full block bg-fern-900">
                  <img
                    src={trip.heroImage}
                    alt={`${trip.title} — ${trip.imageSourceLabel}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-300 block">
                      {trip.duration}
                    </span>
                    <h2 className="font-serif text-xl font-medium mt-0.5">{trip.title}</h2>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="text-sm text-fern-900 leading-relaxed">{trip.tagline}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {trip.attractions.slice(0, 4).map((a, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-ivory-100 px-2.5 py-0.5 text-[11px] font-medium text-fern-900 border border-gold-500/25"
                        >
                          ✦ {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-gold-500/15">
                    <div className="flex items-center justify-between text-xs text-fern-800 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-gold-600" />
                        {trip.dates}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-gold-600" />
                        8–{trip.seatsTotal} Women
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/trips/${trip.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-fern-900 py-2.5 px-3 text-xs font-semibold text-ivory-100 hover:bg-fern-800 transition-colors"
                      >
                        <span>View Itinerary</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={getWhatsAppLink(`Hi Pallavi, I'd like details for ${trip.title} from Bhopal!`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-full bg-emerald-700 py-2.5 px-4 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <nav aria-label="Pachmarhi guides" className="mt-12 flex flex-wrap gap-3 text-sm">
            <span className="font-semibold text-fern-950">Pachmarhi guides:</span>
            <Link href="/pachmarhi-trip-from-bhopal" className="underline decoration-gold-500 underline-offset-4 text-fern-900">Trip from Bhopal</Link>
            <Link href="/pachmarhi-in-january" className="underline decoration-gold-500 underline-offset-4 text-fern-900">Pachmarhi in January</Link>
            <Link href="/is-pachmarhi-safe-for-women" className="underline decoration-gold-500 underline-offset-4 text-fern-900">Is Pachmarhi safe for women?</Link>
            <Link href="/places-to-visit-in-pachmarhi" className="underline decoration-gold-500 underline-offset-4 text-fern-900">Places to visit in Pachmarhi</Link>
          </nav>

          <div className="mt-12 rounded-2xl bg-white border border-gold-500/30 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-gold-600 flex-shrink-0" />
              <p className="text-sm text-fern-900">
                Every Madhya Pradesh departure features vetted MPT &amp; heritage properties, private AC transfers from Bhopal, and a dedicated female trip lead.
              </p>
            </div>
            <Link
              href="/register"
              className="flex-shrink-0 rounded-full bg-gold-500 px-6 py-3 text-xs sm:text-sm font-semibold text-fern-950 hover:bg-gold-400 transition-colors"
            >
              Register Now
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
