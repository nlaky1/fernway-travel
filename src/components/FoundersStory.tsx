"use client";

import React from "react";
import { MessageCircle, Sparkles, Compass, ShieldCheck } from "lucide-react";
import { getWhatsAppLink } from "@/config/site";

export default function FoundersStory() {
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
              In Pallavi&apos;s own words.
            </p>
          </div>

          <article className="max-w-2xl mx-auto font-serif text-lg sm:text-xl leading-relaxed text-fern-950 space-y-5">
            <p className="first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-gold-700">
              Every great journey begins with a thought. Fernway began with a belief — that no woman should have to put her travel dreams on hold because she doesn&apos;t have the right company, feels unsafe or cannot find the right travel experience.
            </p>
            <p>
              After more than 18 years of professional experience across leading organisations, including Deloitte, PwC and EY, I have spent my career in consulting, leadership, strategic planning and managing complex projects. My journey has taught me that excellence lies in the details, thoughtful execution and creating experiences that people can trust.
            </p>
            <p>
              I wanted to bring that professional experience into something closer to my heart — my passion for travelling and exploring the world.
            </p>
            <p>
              I envisioned a space where women could step away from their everyday responsibilities, discover new destinations, build friendships and experience the joy of travelling without compromising on safety, comfort or quality.
            </p>
            <p className="text-2xl sm:text-3xl italic text-fern-900">That vision became Fernway.</p>
            <p>
              Fernway is not just about destinations; it is about freedom, confidence, connection and the courage to explore. Every journey is thoughtfully curated, with handpicked stays, comfortable travel, meaningful experiences and a strong commitment to women&apos;s safety.
            </p>
            <p>
              My ambition is to build more than a travel brand. I want Fernway to grow into a community where women inspire women, strangers become friends and every journey opens the door to new possibilities.
            </p>
            <p>
              Because life is too beautiful to be experienced within familiar boundaries. Every woman deserves her own adventure!
            </p>
            <footer className="pt-2 border-t border-gold-500/30">
              <p className="font-serif italic text-2xl text-fern-900">Pallavi Vyas</p>
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold-700 font-semibold">Founder, Fernway</p>
            </footer>
          </article>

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
