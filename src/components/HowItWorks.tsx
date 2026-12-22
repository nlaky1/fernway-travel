"use client";

import React from "react";
import Link from "next/link";
import { Compass, PhoneCall, CreditCard, Users, Plane, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: Compass,
      title: "Choose Your Journey",
      desc: "Browse our curated tours across Pachmarhi, Gandhi Sagar, Goa, Vietnam, and MP heritage circuits. Pick the dates and pace that fit you.",
    },
    {
      num: "02",
      icon: PhoneCall,
      title: "Quick Chat with Pallavi",
      desc: "Connect on WhatsApp (+91 79999 19170) or a call to clarify safety, dietary needs, room sharing, and departure details from Bhopal.",
    },
    {
      num: "03",
      icon: CreditCard,
      title: "Register & Lock Seat",
      desc: "Submit your registration online and confirm your spot with an easy deposit via UPI, net banking, or card.",
    },
    {
      num: "04",
      icon: Users,
      title: "Pre-Trip Sisterhood Circle",
      desc: "Join the private WhatsApp group before departure to coordinate travel timings, meet your cohort sisters, and get your packing guide.",
    },
    {
      num: "05",
      icon: Plane,
      title: "Arrive & Wander Freely",
      desc: "Board from Bhopal or meet your dedicated female trip lead at the destination. We handle every stay, transfer, and experience.",
    },
  ];

  return (
    <section id="how-it-works" className="py-14 sm:py-20 bg-white relative border-y border-gold-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-ivory-100 border border-gold-500/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 mb-3">
            <span>✦ Seamless &amp; Stress-Free ✦</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-fern-950">
            How It Works in 5 Easy Steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-fern-900 leading-relaxed">
            From the moment you browse to the moment your journey begins, we make every step effortless.
          </p>
        </div>

        {/* 5 Steps Grid - Responsive without squished md columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 relative">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl border border-gold-500/30 bg-ivory-50 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-3xl font-semibold text-gold-600">
                      {s.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fern-900 text-gold-400 shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-fern-950 mb-2">
                    {s.title}
                  </h3>

                  <p className="text-sm text-fern-900 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gold-500/15 text-xs text-fern-700 font-mono font-semibold uppercase tracking-wider">
                  Step {idx + 1} of 5
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-fern-900 px-7 py-3.5 text-sm font-semibold text-ivory-100 shadow-md hover:bg-fern-800 transition-colors group"
          >
            <span>Ready to Join? Complete Registration</span>
            <ArrowRight className="h-4 w-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
