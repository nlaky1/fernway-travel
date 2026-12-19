import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, UserCheck, Heart, HelpCircle, Compass, Sparkles } from "lucide-react";

const EXPLORE_CARDS = [
  {
    href: "/about",
    icon: UserCheck,
    eyebrow: "Our Story",
    title: "Meet Pallavi Vyas",
    desc: "18+ years at Deloitte, PwC & EY — discover why she founded Fernway and the 4 pillars guiding every trip.",
    cta: "Read Our Story",
  },
  {
    href: "/safety",
    icon: ShieldCheck,
    eyebrow: "Peace of Mind",
    title: "Safety Charter",
    desc: "Vetted boutique stays, female trip leads, private sanitized transit, and 24/7 on-ground support protocols.",
    cta: "View Safety Standards",
  },
  {
    href: "/journeys",
    icon: Compass,
    eyebrow: "2026–27 Calendar",
    title: "All Departures & How It Works",
    desc: "Browse every upcoming Madhya Pradesh, coastal India, and international trip alongside our 5-step process.",
    cta: "Browse Journeys",
  },
  {
    href: "/stories",
    icon: Heart,
    eyebrow: "Community",
    title: "Sisterhood Stories",
    desc: "Real reviews from solo women travellers who arrived without a group and left with lifelong friends.",
    cta: "Read Reviews",
  },
  {
    href: "/match-trip",
    icon: Sparkles,
    eyebrow: "Interactive",
    title: "Match Your Trip Quiz",
    desc: "Not sure which departure fits your pace? Answer a few quick questions to get a tailored recommendation.",
    cta: "Take the Quiz",
  },
  {
    href: "/faq",
    icon: HelpCircle,
    eyebrow: "Clarity First",
    title: "Frequently Asked Questions",
    desc: "Details on solo travel, room sharing, cohort sizes (8 to 20 women), deposits, and cancellation policy.",
    cta: "View All FAQs",
  },
];

export default function HomeExploreTeasers() {
  return (
    <section className="py-14 sm:py-20 bg-ivory-100 border-t border-gold-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 shadow-sm">
            <span>✦ Explore Fernway ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-950">
            Everything You Need to Travel with Confidence
          </h2>
          <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
            Jump straight to the page you need — every section has its own dedicated guide.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-2xl bg-white border border-gold-500/25 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:border-gold-500/60 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold-700">
                      {card.eyebrow}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-fern-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-fern-950 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-fern-950 group-hover:text-gold-800 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-fern-900 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gold-500/15 inline-flex items-center gap-1.5 text-xs font-semibold text-fern-950 group-hover:text-gold-700 transition-colors">
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
