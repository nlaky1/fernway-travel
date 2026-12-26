"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Menu, X, Shield, Sparkles, Wind, Gift } from "lucide-react";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";
import LeadCaptureModal from "./LeadCaptureModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 25;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Unified Fixed Navbar & Ticker Container to prevent mobile overlap */}
      <div className="fixed top-0 left-0 right-0 z-40">
        {/* Top Sisterhood Announcement Ticker */}
        <div className="bg-fern-900 text-ivory-100 text-[10px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4 text-center border-b border-gold-500/20">
          <div className="container mx-auto flex items-center justify-center gap-1.5 sm:gap-3">
            <span className="flex h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse flex-shrink-0" />
            <Link href="/register" className="font-light tracking-wider sm:hidden">
              🌸 Pachmarhi · 7–9 Jan · <strong className="font-medium text-gold-300 underline underline-offset-2">Register now →</strong>
            </Link>
            <span className="font-light tracking-wider hidden sm:inline">
              🌸 Next departure: <Link href="/trips/pachmarhi-women-trip" className="font-medium text-gold-300 hover:text-white underline underline-offset-2">Pachmarhi · 7–9 Jan 2027</Link> • ₹13,499 per woman • Starting from Bhopal
            </span>
            <span className="hidden md:inline text-gold-400">✦</span>
            <Link
              href="/register"
              className="hidden sm:inline-flex items-center gap-1 font-medium text-gold-300 hover:text-white underline underline-offset-2 ml-1"
            >
              <Gift className="h-3 w-3 inline text-gold-300" />
              <span>Register for Pachmarhi →</span>
            </Link>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <header
          className={`transition-all duration-300 ${
            scrolled
              ? "bg-[#FAF7F2]/95 backdrop-blur-md shadow-md py-2.5 sm:py-3 border-b border-gold-500/25 text-fern-900"
              : "bg-[#FAF7F2]/90 backdrop-blur-md py-3 sm:py-3.5 border-b border-gold-500/20 text-fern-900"
          }`}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Logo & Emblem Lockup */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
              {/* Official Fernway Brand Emblem */}
              <div className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white border border-gold-500/40 shadow-sm transition-transform group-hover:scale-105 overflow-hidden p-0.5 flex-shrink-0">
                <img
                  src="/brand/fernway_emblem.webp"
                  alt="Fernway Emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-fern-950 group-hover:text-gold-700 transition-colors leading-none">
                  FERNWAY
                </span>
                <span className="text-[8px] sm:text-[9px] font-medium tracking-[0.22em] uppercase text-gold-700 mt-1">
                  Women Who Wander
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links - Crisp Single-Line (Same-Tab Multi-Page Routes) */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-[11px] font-medium uppercase tracking-wider text-fern-800">
              <Link href="/journeys" className="hover:text-gold-600 transition-colors whitespace-nowrap">
                Journeys
              </Link>
              <Link href="/moments" className="hover:text-gold-600 transition-colors text-gold-700 font-semibold whitespace-nowrap">
                ✦ Real Moments
              </Link>
              <Link href="/about" className="hover:text-gold-600 transition-colors whitespace-nowrap">
                Our Story
              </Link>
              <Link href="/safety" className="hidden xl:flex hover:text-gold-600 transition-colors items-center gap-1 whitespace-nowrap">
                <Shield className="h-3 w-3 text-gold-600 flex-shrink-0" />
                <span>Safety</span>
              </Link>
              <Link href="/register" className="hover:text-gold-600 transition-colors font-semibold text-fern-950 whitespace-nowrap">
                Register
              </Link>
              <Link href="/contact" className="hover:text-gold-600 transition-colors whitespace-nowrap">
                Contact Us
              </Link>
              <Link href="/faq" className="hidden xl:inline hover:text-gold-600 transition-colors whitespace-nowrap">
                FAQ
              </Link>
            </nav>

            {/* Action CTAs - Single-Line Guaranteed */}
            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setIsLeadModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-white px-3.5 py-2 text-xs font-semibold text-fern-900 hover:bg-gold-500 hover:text-fern-950 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                title="Request Itinerary & Early Bird Access"
              >
                <Gift className="h-3.5 w-3.5 text-gold-600 flex-shrink-0" />
                <span>Enquire Now</span>
              </button>

              <Link
                href="/match-trip"
                className="hidden xl:inline-flex items-center rounded-full border border-fern-800/20 bg-white px-3.5 py-2 text-xs font-medium text-fern-800 hover:bg-fern-100 transition-colors shadow-sm whitespace-nowrap"
              >
                Match Trip
              </Link>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white shadow-sm hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5 flex-shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile Actions: Claim + Menu */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setIsLeadModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-full bg-gold-500/90 px-3 py-1.5 text-[11px] font-semibold text-fern-950 shadow-sm border border-gold-400"
              >
                <Gift className="h-3 w-3 text-fern-900" />
                <span>Enquire</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-fern-950 focus:outline-none min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Flyout Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-[#FAF7F2] border-b border-gold-500/30 px-5 py-6 shadow-2xl max-h-[calc(100dvh-110px)] overflow-y-auto overscroll-contain animate-in slide-in-from-top-4 duration-300">
              <div className="flex flex-col space-y-3.5 text-sm font-medium text-fern-900">
                <Link
                  href="/journeys"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Upcoming Journeys &amp; How It Works
                </Link>
                <Link
                  href="/madhya-pradesh-women-tours"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Madhya Pradesh Women Tours
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1 font-semibold text-fern-950"
                >
                  ✦ Register for a Trip
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1 font-semibold text-fern-950"
                >
                  Contact Us
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Our Story &amp; Meet Pallavi
                </Link>
                <Link
                  href="/safety"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Safety Charter &amp; Vetted Stays
                </Link>
                <Link
                  href="/moments"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1 font-semibold text-gold-700"
                >
                  ✦ Real Traveler Moments (Photo/Video)
                </Link>
                <Link
                  href="/stories"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Sisterhood Stories &amp; Reviews
                </Link>
                <Link
                  href="/match-trip"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Match Your Trip Quiz
                </Link>
                <Link
                  href="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-600 py-1"
                >
                  Frequently Asked Questions
                </Link>

                <div className="pt-4 border-t border-gold-500/20 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsLeadModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3 text-xs font-semibold text-fern-950 shadow-md cursor-pointer"
                  >
                    <Gift className="h-4 w-4" />
                    <span>Request Itinerary &amp; Early Bird Access</span>
                  </button>

                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-emerald-700 py-3 text-xs font-semibold text-white shadow-md"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Talk with Pallavi ({SITE_CONFIG.phone.display})</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Global Lead Capture Modal */}
      <LeadCaptureModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
      />
    </>
  );
}
