"use client";

import React from "react";
import { MessageCircle, Sparkles, Compass, ShieldCheck, Heart } from "lucide-react";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";

export default function FoundersStory() {
  return (
    <section id="story" className="py-24 bg-ivory-100 relative overflow-hidden">
      {/* Delicate background ambient foliage */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-fern-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto rounded-3xl bg-white border border-gold-500/30 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 cut-paper-2">
          
          {/* Left Column: Authentic Sunlit Portrait of Pallavi Vyas (No Dark Overlays) */}
          <div className="lg:col-span-5 relative bg-gradient-to-b from-[#FDFCFA] via-[#FAF6ED] to-[#F3ECE0] flex flex-col justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gold-500/25">
            
            {/* Top Founder Seal Badge */}
            <div className="self-start rounded-full bg-white px-3.5 py-1.5 text-xs font-mono text-gold-800 border border-gold-500/40 flex items-center gap-2 shadow-sm mb-4">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              <span className="font-semibold tracking-wider uppercase">Meet the Founder</span>
            </div>

            {/* Sunlit Crisp Portrait Card */}
            <div className="relative my-auto flex flex-col items-center text-center">
              <div className="relative group">
                {/* Golden ambient halo */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-gold-400/30 via-fern-400/20 to-gold-300/30 blur-lg" />
                
                {/* Photo Container */}
                <div className="relative w-64 sm:w-72 h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-xl bg-white p-1.5">
                  <img
                    src="/brand/pallavi_vyas.webp"
                    alt="Pallavi Vyas in sunlit Kashmiri mustard flower fields"
                    className="h-full w-full object-cover object-center rounded-xl transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle golden corner embellishments */}
                  <div className="absolute top-3 left-3 text-gold-400 text-xs font-serif select-none">✦</div>
                  <div className="absolute top-3 right-3 text-gold-400 text-xs font-serif select-none">✦</div>
                </div>
              </div>

              {/* Founder Name & Credentials */}
              <div className="mt-5 space-y-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-fern-950">
                  Pallavi Vyas
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-700 font-semibold">
                  Founder &amp; Chief Wanderer
                </p>
                <p className="text-xs text-fern-600 font-light">
                  Solo Traveler • Trip Architect • India &amp; Beyond
                </p>
                <p className="text-[11px] text-fern-500 font-medium pt-0.5">
                  Primary Departure Hub: Bhopal, MP
                </p>
              </div>
            </div>

            {/* Bottom Quote Card */}
            <div className="mt-6 rounded-2xl bg-white/95 border border-gold-500/30 p-4 text-fern-900 shadow-md">
              <p className="font-serif italic text-xs sm:text-sm text-fern-800 leading-relaxed">
                &quot;Women shouldn&apos;t have to put their travel dreams on hold just because they couldn&apos;t find the right company.&quot;
              </p>
              <div className="mt-2.5 flex items-center justify-between border-t border-gold-500/15 pt-2 text-xs">
                <span className="text-[11px] text-fern-500 font-medium">Founder&apos;s Promise</span>
                <span className="font-script text-2xl text-gold-700 font-bold">Pallavi</span>
              </div>
            </div>
          </div>

          {/* Right Column: Founder's Personal Letter & Vision */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between bg-ivory-50/70">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                <Compass className="h-3.5 w-3.5" />
                <span>The Story Behind the Brand</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-900 leading-tight">
                Why I Created Fernway
              </h2>

              <div className="space-y-3.5 text-xs sm:text-sm text-fern-800 font-light leading-relaxed">
                <p>
                  Honestly, Fernway started with a thought that had been somewhere in my mind for a very long time.
                  I have always loved travelling. For me, travelling is not just about visiting beautiful places;
                  it is about experiencing life, meeting new people, discovering different cultures, and taking a little break from our everyday world.
                </p>

                <p>
                  Over time, I met so many women who shared the same passion for travelling but somehow
                  never got around to taking those trips. Some didn’t have friends who shared their travel interests,
                  some were concerned about safety, and some simply wanted to travel without having to worry about everyone’s comfort and convenience.
                </p>

                <div className="rounded-xl border-l-4 border-gold-500 bg-white p-4 text-fern-900 italic font-serif text-sm sm:text-base my-2 shadow-sm border border-gold-500/20">
                  &quot;The name <strong>Fernway</strong> has a beautiful thought behind it. Inspired by the imagery of a fresh new leaf reaching towards the sky, it represents growth, freedom, and the desire to fly high. It symbolises every woman who wants to spread her wings, explore the world, and live life on her own terms.&quot;
                </div>

                <p>
                  My vision for Fernway is simple: I want women to enjoy beautiful journeys without worrying about safety, accommodation, planning, or the quality of their travel experience. I want to bring together wonderful women and offer thoughtfully curated trips with premium stays, comfortable travel, memorable experiences and, above all, an uncompromising focus on safety.
                </p>

                <p>
                  When I say <em>solo travel</em>, I don’t mean travelling alone. I mean travelling with like-minded women while enjoying the freedom to be yourself, away from your everyday roles and responsibilities.
                </p>

                <p className="font-medium text-fern-900">
                  Fernway is not just another tour group. It is a warm community where strangers become friends, friends become travel buddies, and every journey becomes a treasured memory.
                </p>
              </div>
            </div>

            {/* Bottom Actions & Signoff */}
            <div className="mt-8 pt-6 border-t border-gold-500/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-fern-800 border border-sage-300">
                  <ShieldCheck className="h-5 w-5 text-fern-700" />
                </div>
                <div className="text-xs">
                  <span className="font-medium text-fern-900 block">Personal Safety Escort</span>
                  <span className="text-fern-600 font-light">Direct phone access to Pallavi on every trip</span>
                </div>
              </div>

              <a
                href={getWhatsAppLink("Hi Pallavi, I just read your story on the Fernway website and would love to say hello!")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-emerald-800 transition-all hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat with Pallavi on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
