"use client";

import React from "react";
import { MessageCircle, Sparkles, Compass, ShieldCheck, Briefcase, HeartHandshake, Globe2 } from "lucide-react";
import { getWhatsAppLink } from "@/config/site";

export default function FoundersStory() {
  const storyPillars = [
    {
      icon: Globe2,
      label: "The Belief",
      title: "Dreams Shouldn’t Wait for Company",
      desc: "Fernway began with a simple conviction: no woman should pause her desire to see the world because she lacks the right travel companions, feels uncertain about safety, or cannot find a thoughtfully planned experience.",
    },
    {
      icon: Briefcase,
      label: "The Standard",
      title: "Global Precision, Personal Care",
      desc: "Drawing on over 18 years of leadership and consulting across Deloitte, PwC, and EY, every itinerary is built with disciplined attention to detail — turning complex logistics into seamless journeys people can genuinely trust.",
    },
    {
      icon: HeartHandshake,
      label: "The Community",
      title: "Where Strangers Become Sisters",
      desc: "Beyond destinations, Fernway is a welcoming women’s travel community where everyday roles step aside, genuine friendships form, and every departure opens the door to renewed confidence and freedom.",
    },
  ];

  return (
    <section id="story" className="py-14 sm:py-20 bg-ivory-100 relative overflow-hidden">
      {/* Delicate background ambient foliage */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-fern-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-14">
        {/* PART 1: MEET THE FOUNDER (PALLAVI VYAS) */}
        <div className="max-w-6xl mx-auto rounded-3xl bg-white border border-gold-500/30 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Authentic Sunlit Portrait */}
          <div className="lg:col-span-5 relative bg-gradient-to-b from-[#FDFCFA] via-[#FAF6ED] to-[#F3ECE0] flex flex-col justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gold-500/25">
            <div className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-mono text-gold-800 border border-gold-500/40 flex items-center gap-2 shadow-sm mb-4">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              <span className="font-semibold tracking-wider uppercase">Meet the Founder</span>
            </div>

            <div className="relative my-auto flex flex-col items-center text-center">
              <div className="relative w-60 sm:w-72 h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-lg bg-white p-1.5">
                <img
                  src="/brand/pallavi_vyas.webp"
                  alt="Pallavi Vyas — Founder of Fernway"
                  className="h-full w-full object-cover object-center rounded-xl"
                />
              </div>

              <div className="mt-5 space-y-1.5">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-fern-950">
                  Pallavi Vyas
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-700 font-bold">
                  Founder &amp; Trip Architect
                </p>
                <p className="text-sm text-fern-900 font-medium">
                  Solo Traveler • India &amp; Beyond
                </p>
                <p className="text-xs text-fern-700 font-medium">
                  Primary Departure Hub: Bhopal, MP
                </p>

                {/* Experience Credential Badges */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-1.5">
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-fern-900 border border-gold-500/35 shadow-sm">
                    18+ Years Leadership
                  </span>
                  <span className="rounded-full bg-fern-900 px-3 py-1 text-[11px] font-semibold text-gold-300 shadow-sm">
                    Ex-Deloitte • PwC • EY
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-white border border-gold-500/30 p-4 text-fern-950 shadow-sm">
              <p className="font-serif italic text-sm text-fern-900 leading-relaxed">
                &quot;Every woman deserves her own adventure — without compromising on safety, comfort, or quality.&quot;
              </p>
              <div className="mt-2.5 flex items-center justify-between border-t border-gold-500/15 pt-2 text-xs">
                <span className="text-[11px] text-fern-600 font-medium">Founder&apos;s Promise</span>
                <span className="font-script text-2xl text-gold-700 font-bold">Pallavi</span>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Founder Intro */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-ivory-50/60">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                <Compass className="h-4 w-4" />
                <span>Leadership Meets Wanderlust</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-950 leading-tight">
                Meet Pallavi Vyas
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-fern-900 leading-relaxed">
                <p>
                  Before founding Fernway, Pallavi spent more than{" "}
                  <strong className="font-semibold text-fern-950">18 years in consulting, leadership, and strategic planning</strong>{" "}
                  with global organisations including{" "}
                  <strong className="font-semibold text-fern-950">Deloitte, PwC, and EY</strong>. Managing high-stakes, complex projects instilled one core principle: true excellence lives in the details, thoughtful execution, and earning people’s trust.
                </p>

                <p>
                  Fernway brings that same rigour and reliability to something deeply personal — curating safe, unhurried, and beautifully executed journeys for women who are ready to step outside familiar routines.
                </p>

                <div className="rounded-xl border-l-4 border-gold-500 bg-white p-4 text-fern-950 italic font-serif text-base sm:text-lg shadow-sm border border-gold-500/20">
                  &quot;Because life is far too rich to stay within familiar boundaries — we handle every detail so you can simply travel freely, safely, and in style.&quot;
                </div>

                <p>
                  From handpicked stays and vetted private transfers to dedicated on-ground care, Pallavi personally oversees every departure from Bhopal across Madhya Pradesh, India, and beyond — ensuring solo travelers arrive with ease and leave with lifelong friends.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gold-500/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-50 text-gold-700 border border-gold-400/40 flex-shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold text-fern-950 block">Personal Founder Oversight</span>
                  <span className="text-fern-700">Direct WhatsApp access to Pallavi on every trip</span>
                </div>
              </div>

              <a
                href={getWhatsAppLink("Hi Pallavi, I just read your story on the Fernway website and would love to connect!")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat with Pallavi</span>
              </a>
            </div>
          </div>
        </div>

        {/* PART 2: DEDICATED "OUR STORY" SECTION */}
        <div
          id="our-story"
          className="max-w-6xl mx-auto rounded-3xl bg-white border border-gold-500/30 p-6 sm:p-10 shadow-lg space-y-8"
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-ivory-100 border border-gold-500/35 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              <span>✦ What&apos;s Our Story ✦</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-950">
              The Story Behind Fernway
            </h2>
            <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
              Inspired by the fern reaching toward open skies, Fernway was built to bridge the gap between a woman’s desire to explore and the trust required to actually go.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {storyPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-ivory-50 border border-gold-500/25 p-6 space-y-3 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-gold-700 font-bold">
                      {item.label}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-fern-900 text-gold-400">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-fern-950">
                    {item.title}
                  </h3>
                  <p className="text-sm text-fern-900 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Signature Tagline Banner */}
          <div className="rounded-2xl bg-fern-950 text-ivory-100 p-6 sm:p-8 text-center border border-gold-500/30 space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold-400 font-semibold">
              Fernway • A Women&apos;s Travel Community
            </p>
            <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-white">
              &ldquo;More than a journey. A little more freedom, a lot more life.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
