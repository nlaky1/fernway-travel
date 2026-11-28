"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";

export default function BrandPillars() {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: "explore",
      title: "EXPLORE",
      subtitle: "Uncurated Natural Wonders & Hidden Corners",
      iconSrc: "/brand/pillar_explore.webp",
      quote: "Travelling is not just about visiting beautiful places; it's about feeling alive in the world.",
      description:
        "We sidestep crowded commercial tourist tracks in favour of secret waterfalls in Meghalaya, dawn shikara boat rides on quiet Dal Lake channels, and private dining in sandstone havelis. Each itinerary is balanced: thrilling discovery in the morning, unhurried leisure in the afternoon.",
      points: [
        "Hidden trails vetted for ease and scenic glory",
        "Local female storytellers & indigenous guides",
        "Golden-hour photography spots with nobody else around",
      ],
      bgGradient: "from-fern-900 to-fern-800",
      accent: "text-gold-400",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "travel",
      title: "TRAVEL",
      subtitle: "Effortless Comfort & Thoughtful Little Luxuries",
      iconSrc: "/brand/pillar_travel.webp",
      quote: "Enjoying a holiday means feeling pampered, secure, and completely relaxed.",
      description:
        "No luggage wrestling, no negotiating taxi rates, no checking hotel door locks twice. From private air-conditioned transport with verified drivers to handpicked 4★ & 5★ boutique heritage stays, every little logistical detail is solved before you even land.",
      points: [
        "Boutique hotels personally slept in and inspected by Pallavi",
        "Spacious private vehicles with verified courteous chauffeurs",
        "Curated regional tasting menus with dietary preferences respected",
      ],
      bgGradient: "from-gold-900 to-gold-800",
      accent: "text-gold-300",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "connect",
      title: "CONNECT",
      subtitle: "Strangers on Day 1. Travel Sisters for Life.",
      iconSrc: "/brand/pillar_connect.webp",
      quote: "When I say solo travel, I mean travelling with like-minded women while enjoying the freedom to be yourself.",
      description:
        "Whether you are in your 20s or your 60s, a doctor, artist, entrepreneur, or homemaker, something magical happens when women travel together. By Day 2, awkwardness dissolves into uncontrollable laughter over midnight chai and shared sunsets.",
      points: [
        "Private WhatsApp Sisterhood Circle 14 days before flying",
        "Equal mix of first-time solo travelers and experienced wanderers",
        "Zero judgment, zero pretense — just warmth and sisterhood",
      ],
      bgGradient: "from-fern-950 to-fern-900",
      accent: "text-emerald-400",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "grow",
      title: "GROW",
      subtitle: "Spreading Your Wings & Living on Your Own Terms",
      iconSrc: "/brand/pillar_grow.webp",
      quote: "Inspired by a fresh new leaf reaching towards the sky — symbolising every woman who wants to fly high.",
      description:
        "Step away from your everyday titles, deadlines, family duties, and compromises. Discover how capable, joyful, and adventurous you feel when you give yourself permission to explore the world on your terms.",
      points: [
        "Reclaim your independence and travel confidence",
        "Come home revitalised with stories your friends will envy",
        "Lifelong friends you can plan your next five trips with",
      ],
      bgGradient: "from-sage-700 to-fern-900",
      accent: "text-sage-300",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const current = pillars[activeTab];

  return (
    <section id="pillars" className="py-24 bg-ivory-100 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
            <span>✦ The Fernway Philosophy ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-fern-900">
            Four Pillars of Every Journey
          </h2>
          <p className="mt-3 text-sm sm:text-base text-fern-700 font-light">
            Crafted from the symbols embedded in our official brand emblem, these four ideals define every itinerary we curate.
          </p>
        </div>

        {/* Tab Pills with Official Brand Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {pillars.map((pillar, idx) => (
            <button
              key={pillar.id}
              onClick={() => setActiveTab(idx)}
              className={`group flex items-center gap-3 rounded-full px-5 py-2.5 transition-all duration-300 text-xs sm:text-sm font-medium border ${
                activeTab === idx
                  ? "bg-fern-900 text-ivory-100 border-gold-500 shadow-lg scale-105"
                  : "bg-white text-fern-800 border-gold-500/20 hover:border-gold-500/60 shadow-sm"
              }`}
            >
              <div className="h-8 w-8 rounded-full overflow-hidden bg-white/10 p-0.5 flex items-center justify-center border border-gold-500/30">
                <img
                  src={pillar.iconSrc}
                  alt={pillar.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="tracking-wider uppercase font-semibold">{pillar.title}</span>
            </button>
          ))}
        </div>

        {/* Pillar Presentation Stage */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-gold-500/30 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 cut-paper-2">
          {/* Visual Side */}
          <div className="md:col-span-5 relative min-h-[360px] md:min-h-full">
            <img
              src={current.image}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-fern-950/80 via-fern-950/20 to-transparent" />
            
            {/* Overlay Emblem Badge */}
            <div className="absolute top-5 left-5 h-16 w-16 rounded-full bg-white/90 backdrop-blur-md p-1 border-2 border-gold-400 shadow-xl">
              <img
                src={current.iconSrc}
                alt={current.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-ivory-100">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gold-300 block mb-1">
                Pillar {activeTab + 1} of 4
              </span>
              <h3 className="font-serif text-2xl font-medium">{current.title}</h3>
            </div>
          </div>

          {/* Editorial Content Side */}
          <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-600 font-semibold block mb-2">
                {current.subtitle}
              </span>
              <p className="font-serif italic text-lg sm:text-xl text-fern-900 border-l-2 border-gold-500 pl-4 my-4">
                &quot;{current.quote}&quot;
              </p>
              <p className="text-xs sm:text-sm text-fern-700 font-light leading-relaxed">
                {current.description}
              </p>

              {/* Bullet Points */}
              <div className="mt-6 space-y-2.5">
                {current.points.map((pt, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-fern-800">
                    <CheckCircle2 className="h-4 w-4 text-gold-600 flex-shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gold-500/20 flex items-center justify-between">
              <a
                href={getWhatsAppLink(`Hi Pallavi, I'd love to know how the ${current.title} philosophy is woven into upcoming trips!`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-fern-900 hover:text-gold-700 transition-colors"
              >
                <span>Ask Pallavi about this pillar</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
              </a>

              <div className="flex gap-1.5">
                {pillars.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === activeTab ? "w-6 bg-gold-500" : "w-2 bg-fern-200"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
