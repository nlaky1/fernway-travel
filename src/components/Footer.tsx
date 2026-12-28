"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Mail, MapPin, Heart, ArrowUp, Sparkles, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-fern-950 text-ivory-100 pt-20 pb-12 relative overflow-hidden border-t border-gold-500/25">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-fern-700/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Brand Identity & Official Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white border-2 border-gold-400 overflow-hidden p-1 shadow-lg flex-shrink-0">
                <img
                  src="/brand/fernway_emblem.webp"
                  alt="Fernway Official Emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-3xl font-semibold tracking-wider text-ivory-100 block">
                  FERNWAY
                </span>
                <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-gold-400">
                  {SITE_CONFIG.subTagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-ivory-300 font-light leading-relaxed max-w-sm">
              Inspired by the imagery of a fresh new leaf reaching towards the sky, Fernway is a luxury women-only travel collective offering boutique group journeys with handpicked stays, vetted safety charters, and small sisterhood cohorts of 8 to 20.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-fern-900 text-gold-400 hover:bg-gold-500 hover:text-fern-950 transition-colors border border-gold-500/30"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-fern-900 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors border border-emerald-500/30"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links: Curated Journeys */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-gold-400">
              Curated Journeys
            </h4>
            <ul className="space-y-2 text-xs text-ivory-300 font-light">
              <li>
                <Link href="/journeys" className="text-gold-300 font-medium hover:text-gold-200 transition-colors">
                  All Upcoming Journeys
                </Link>
              </li>
              <li>
                <Link href="/madhya-pradesh-women-tours" className="text-gold-300 font-medium hover:text-gold-200 transition-colors">
                  Madhya Pradesh Women Tours
                </Link>
              </li>
              <li>
                <Link href="/trips/pachmarhi-women-trip" className="hover:text-gold-300 transition-colors">
                  Pachmarhi, MP (Jan 7–9, 2027)
                </Link>
              </li>
              <li>
                <Link href="/trips/gandhi-sagar-women-trip" className="hover:text-gold-300 transition-colors">
                  Gandhi Sagar, MP (Jan 19–22, 2027)
                </Link>
              </li>
              <li>
                <Link href="/trips/goa-women-group-trip" className="hover:text-gold-300 transition-colors">
                  Goa Coastal (Feb 15–19, 2027)
                </Link>
              </li>
              <li>
                <Link href="/trips/vietnam-women-group-tour" className="hover:text-gold-300 transition-colors">
                  Vietnam Heritage (Mar 14–20, 2027)
                </Link>
              </li>
              <li>
                <Link href="/trips/chanderi-women-heritage-trip" className="hover:text-gold-300 transition-colors">
                  Chanderi, Ujjain &amp; Maheshwar
                </Link>
              </li>
              <li>
                <Link href="/moments" className="hover:text-gold-300 transition-colors">
                  ✦ Explore Photos &amp; Reels
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gold-300 font-medium hover:text-gold-200 transition-colors">
                  ✦ Register for a Journey →
                </Link>
              </li>
            </ul>
          </div>

          {/* About Fernway */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-gold-400">
              About Fernway
            </h4>
            <ul className="space-y-2 text-xs text-ivory-300 font-light">
              <li>
                <Link href="/about" className="hover:text-gold-300 transition-colors">
                  Our Story &amp; Founder
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-gold-300 transition-colors">
                  Safety Charter &amp; Vetted Stays
                </Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-gold-300 transition-colors">
                  Sisterhood Stories &amp; Reviews
                </Link>
              </li>
              <li>
                <Link href="/match-trip" className="hover:text-gold-300 transition-colors">
                  Match Your Trip Quiz
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-300 transition-colors font-medium text-ivory-100">
                  Contact Us &amp; Concierge
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-gold-300 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Concierge Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-gold-400">
              Concierge Contact
            </h4>
            <div className="space-y-2.5 text-xs text-ivory-300 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>Starting Hub: Bhopal, Madhya Pradesh • Traveling India &amp; Beyond</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-400 flex-shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone.raw}`}
                  className="hover:text-gold-300 transition-colors"
                >
                  {SITE_CONFIG.phone.display}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300 transition-colors font-medium text-emerald-400"
                >
                  {SITE_CONFIG.phone.display} (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-400 flex-shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email.general}`}
                  className="hover:text-gold-300 transition-colors"
                >
                  {SITE_CONFIG.email.general}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-gold-400 block mb-1">
                Founder Access
              </span>
              <p className="text-xs text-ivory-200">
                Talk directly with Pallavi Vyas on WhatsApp for custom group requests &amp; safety briefings.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-400 font-light">
          <div>
            <p>
              &copy; {new Date().getFullYear()} Fernway Travel Collective ({SITE_CONFIG.domain.production.replace('https://', '')}). All rights reserved.
            </p>
            <p className="text-[10px] text-ivory-500 mt-0.5">
              Travel Freely • Travel Safely • Travel in Style. Solo, Not Alone.
            </p>
          </div>

          <div className="flex items-center gap-4 pr-14 sm:pr-16">
            <span className="flex items-center gap-1 text-[11px] text-gold-400">
              <Heart className="h-3 w-3 fill-gold-400 text-gold-400" />
              <span>Made with love for women wanderers</span>
            </span>

            <button
              onClick={scrollToTop}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-fern-900 border border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-fern-950 transition-colors cursor-pointer"
              aria-label="Back to top"
              style={{ marginRight: "4.5rem" }}
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
