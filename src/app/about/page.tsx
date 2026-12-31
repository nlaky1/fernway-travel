import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import FoundersStory from "@/components/FoundersStory";
import BrandPillars from "@/components/BrandPillars";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Pallavi Vyas & Our Story | Fernway Women-Only Travel",
  description:
    "Meet Pallavi Vyas, founder of Fernway (18+ years leadership at Deloitte, PwC & EY), and discover the story and 4 pillars behind Bhopal's women-only travel community.",
  alternates: {
    canonical: "https://www.fernway.in/about",
  },
};

const CERTIFICATES = [
  {
    title: "Tour Coordinator Skills",
    src: "/brand/cert_tour_coordinator.webp",
    id: "TRCO-2026-2026-c0667305-280901",
  },
  {
    title: "Tourism & Travel Management",
    src: "/brand/cert_tourism_travel_management.webp",
    id: "TRCO-2026-2026-c0667305-280901-2",
  },
];

const STATS = [
  { value: "8–20 Women", label: "Intimate Cohort Size" },
  { value: "18+ Years", label: "Big-4 Leadership Experience" },
  { value: "Bhopal Hub", label: "MP, India & Beyond" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />
      <div className="flex-1 pt-24 sm:pt-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-6 space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About & Our Story", href: "/about" },
            ]}
          />
          <div className="max-w-3xl space-y-2">
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              About Fernway &amp; Pallavi Vyas
            </h1>
            <p className="text-sm sm:text-base text-fern-800 leading-relaxed">
              Thoughtfully planned women-only group journeys rooted in warmth, discipline, and genuine care.
            </p>
          </div>

          {/* Editorial 3-Stat Credibility Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-4xl">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white border border-gold-500/25 px-5 py-4 shadow-sm"
              >
                <p className="font-serif text-xl sm:text-2xl font-semibold text-fern-950">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-wider text-gold-700 font-semibold mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <FoundersStory />

        {/* Founder certificates */}
        <section id="certificates" className="py-12 sm:py-16 bg-white border-y border-gold-500/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-6">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-700 font-bold">
                <Award className="h-4 w-4" />
                Certified Trip Leader
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-fern-950">
                Pallavi&apos;s travel certifications
              </h2>
              <p className="text-sm sm:text-base text-fern-800">
                Pallavi has completed and passed the skill tests for Tour Coordinator Skills and
                Tourism &amp; Travel Management (Beep Learning, December 2026).
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CERTIFICATES.map((cert) => (
                <a
                  key={cert.id}
                  href={cert.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-gold-500/30 bg-ivory-100 p-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  <img
                    src={cert.src}
                    alt={`Certificate: ${cert.title} awarded to Pallavi Vyas`}
                    loading="lazy"
                    width={1400}
                    height={990}
                    className="w-full h-auto rounded-xl"
                  />
                  <p className="mt-3 font-serif text-lg text-fern-950">{cert.title}</p>
                  <p className="text-xs text-fern-700">Certificate ID: {cert.id}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <BrandPillars />

        {/* Subtle Bottom CTA Strip */}
        <section className="py-14 bg-ivory-100 border-t border-gold-500/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-fern-950">
              Ready to travel with us?
            </h2>
            <p className="text-sm sm:text-base text-fern-800">
              Browse our upcoming small-group departures or reserve your seat in minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/journeys"
                className="inline-flex items-center gap-2 rounded-full border border-fern-900/30 bg-white px-6 py-3 text-sm font-semibold text-fern-950 hover:bg-fern-900 hover:text-white transition-colors"
              >
                <span>Explore Journeys</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-fern-950 shadow-md hover:bg-gold-400 transition-colors"
              >
                <span>Register for a Trip</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
