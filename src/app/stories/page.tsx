import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import TravellerStories from "@/components/TravellerStories";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Sisterhood Stories & Traveller Reviews | Fernway",
  description:
    "Read real reviews and stories from solo women travellers who journeyed with Fernway across India and beyond — comfort, safety, and lasting friendships.",
  alternates: {
    canonical: "https://www.fernway.in/stories",
  },
};

export default function StoriesPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />

      <div className="flex-1 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Sisterhood Stories", href: "/stories" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 shadow-sm">
              <Heart className="h-3.5 w-3.5" />
              <span>Verified Community Voices</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Sisterhood Stories &amp; Reviews
            </h1>
            <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
              Hear directly from women who arrived as solo travellers and returned home with lifelong friends.
            </p>
            <div className="pt-1">
              <Link
                href="/moments"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-white px-4 py-2 text-xs font-semibold text-fern-950 hover:bg-gold-500 transition-colors"
              >
                <span>See Real Photos &amp; Video Reels</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <TravellerStories />
      </div>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
