import React from "react";
import Navbar from "@/components/Navbar";
import HeroBlowingPetalsSlider from "@/components/HeroBlowingPetalsSlider";
import TrustStrip from "@/components/TrustStrip";
import BrandPillars from "@/components/BrandPillars";
import RealSisterhoodGallery from "@/components/RealSisterhoodGallery";
import TripShowcase from "@/components/TripShowcase";
import SafetyCharter from "@/components/SafetyCharter";
import FoundersStory from "@/components/FoundersStory";
import HowItWorks from "@/components/HowItWorks";
import TravellerStories from "@/components/TravellerStories";
import TripMatchmakerQuiz from "@/components/TripMatchmakerQuiz";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import ScrollAnimationProvider from "@/components/ScrollAnimationProvider";

export default function Home() {
  return (
    <ScrollAnimationProvider>
      <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans selection:bg-gold-500 selection:text-white relative">
        {/* Top Header & Navigation */}
        <Navbar />

        {/* The Requested Womancentric Hero Slider: Woman Blowing Kiss with Ferns & Petals, Shifting Locations */}
        <HeroBlowingPetalsSlider />

        {/* Key Trust Signals */}
        <div className="reveal-on-scroll">
          <TrustStrip />
        </div>

        {/* Curated Departures & Full Itineraries */}
        <div className="reveal-on-scroll">
          <TripShowcase />
        </div>

        {/* Real Unfiltered Sisterhood Moments & Video Reels (Client's Authentic Photos & Reels) */}
        <div className="reveal-on-scroll">
          <RealSisterhoodGallery />
        </div>

        {/* The 4 Brand Pillars (Explore • Travel • Connect • Grow with Official Brand Badges) */}
        <div className="reveal-on-scroll">
          <BrandPillars />
        </div>

        {/* Zero-Compromise Safety Charter */}
        <div className="reveal-on-scroll">
          <SafetyCharter />
        </div>

        {/* The Founder's Story: Meet Pallavi Vyas (Sunlit Authentic Portrait in Kashmiri Mustard Fields) */}
        <div className="reveal-on-scroll">
          <FoundersStory />
        </div>

        {/* 5-Step Booking Journey */}
        <div className="reveal-on-scroll">
          <HowItWorks />
        </div>

        {/* Sisterhood Wall & Reviews */}
        <div className="reveal-on-scroll">
          <TravellerStories />
        </div>

        {/* Interactive Trip Matchmaker Quiz & Lead Magnet */}
        <div className="reveal-on-scroll">
          <TripMatchmakerQuiz />
        </div>

        {/* Comprehensive FAQs */}
        <div className="reveal-on-scroll">
          <FAQSection />
        </div>

        {/* Footer */}
        <Footer />

        {/* Persistent Floating WhatsApp Concierge */}
        <WhatsAppFloatingButton />
      </main>
    </ScrollAnimationProvider>
  );
}
