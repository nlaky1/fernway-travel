import React from "react";
import Navbar from "@/components/Navbar";
import LogoSplashLoader from "@/components/LogoSplashLoader";
import HeroCleanSlider from "@/components/HeroCleanSlider";
import OriginalBlowingPetalsHero from "@/components/OriginalBlowingPetalsHero";
import TrustStrip from "@/components/TrustStrip";
import ExploreMomentsTeaser from "@/components/ExploreMomentsTeaser";
import TripShowcase from "@/components/TripShowcase";
import HomeExploreTeasers from "@/components/HomeExploreTeasers";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import ScrollAnimationProvider from "@/components/ScrollAnimationProvider";

export default function Home() {
  return (
    <ScrollAnimationProvider>
      <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans selection:bg-gold-500 selection:text-white relative overflow-x-hidden">
        {/* Animated Full-Screen Logo Loader -> Flies to Top-Left */}
        <LogoSplashLoader />

        {/* Top Header & Navigation */}
        <Navbar />

        {/* 1. Ultra-Clean Full-Bleed Image Slider + Tagline + Scroll Down Button */}
        <HeroCleanSlider />

        {/* 2. Original Live "Girl Blowing Petals" Section (Untouched from production) */}
        <OriginalBlowingPetalsHero />

        {/* All Curated Tour Packages in One Go (Smooth Horizontal Scrollable Cards) */}
        <TripShowcase />

        {/* Key Trust Signals */}
        <div className="reveal-on-scroll">
          <TrustStrip />
        </div>

        {/* Real Unfiltered Sisterhood Moments Teaser (Links to /moments) */}
        <ExploreMomentsTeaser />

        {/* Multi-Page Explore Hub (Same-Tab Links to Dedicated SEO Pages) */}
        <div className="reveal-on-scroll">
          <HomeExploreTeasers />
        </div>

        {/* Footer */}
        <Footer />

        {/* Persistent Floating WhatsApp Concierge */}
        <WhatsAppFloatingButton />
      </main>
    </ScrollAnimationProvider>
  );
}
