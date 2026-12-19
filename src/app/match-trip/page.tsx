import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import TripMatchmakerQuiz from "@/components/TripMatchmakerQuiz";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Match Your Trip Quiz | Fernway Women-Only Travel",
  description:
    "Take Fernway's quick interactive quiz to discover which upcoming women-only group journey matches your travel pace, interests, and comfort style.",
  alternates: {
    canonical: "https://www.fernway.in/match-trip",
  },
};

export default function MatchTripPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />

      <div className="flex-1 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Match Your Trip", href: "/match-trip" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Find Your Ideal Fernway Journey
            </h1>
            <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
              Answer a few quick questions and we will recommend the best upcoming departure for your travel style.
            </p>
          </div>
        </div>

        <TripMatchmakerQuiz />
      </div>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
