import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Camera, Play, ArrowRight, MapPin } from "lucide-react";

const FEATURED_MOMENTS = [
  {
    title: "Pachmarhi MPT Amaltas",
    location: "Pachmarhi, MP",
    image: "/real-travelers/pachmarhi_mpt_cottage.webp",
    isVideo: false,
  },
  {
    title: "Gandhi Sagar Hidden Gem",
    location: "Gandhi Sagar, MP",
    image: "/real-travelers/gandhisagar_mpt_resort_poster.webp",
    isVideo: true,
  },
  {
    title: "Saree Soirée at Tulip Garden",
    location: "Srinagar, Kashmir",
    image: "/real-travelers/kashmir_tulip_sisters.webp",
    isVideo: false,
  },
  {
    title: "Halong Bay Emerald Karsts",
    location: "Halong Bay, Vietnam",
    image: "/real-travelers/vietnam_halong_cruise_poster.webp",
    isVideo: true,
  },
];

export default function ExploreMomentsTeaser() {
  return (
    <section id="real-moments" className="py-16 sm:py-20 bg-[#FAF7F2] text-fern-950 border-y border-gold-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-fern-900 shadow-sm mb-3">
              <Camera className="h-3.5 w-3.5 text-gold-600" />
              <span>100% Real Travelers • Photos &amp; Reels</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-950">
              Real Women. Real Sisterhood.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-fern-900 leading-relaxed">
              Candid glimpses, MPT heritage stays, saree walks, and video reels from actual Fernway departures.
            </p>
          </div>

          <Link
            href="/moments"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-fern-900 px-6 py-3 text-sm font-semibold text-ivory-100 shadow-md hover:bg-fern-800 transition-colors self-start md:self-auto"
          >
            <span>Explore Photos &amp; Reels</span>
            <ArrowRight className="h-4 w-4 text-gold-400" />
          </Link>
        </div>

        {/* Clean 4-Card Visual Preview Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {FEATURED_MOMENTS.map((item, idx) => (
            <Link
              key={idx}
              href="/moments"
              className="group relative h-56 sm:h-72 rounded-2xl overflow-hidden border border-gold-500/30 bg-white shadow-md hover:shadow-xl transition-shadow"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fern-950/90 via-fern-950/25 to-transparent" />

              {item.isVideo && (
                <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-gold-500 text-fern-950 flex items-center justify-center shadow-md">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </div>
              )}

              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <div className="flex items-center gap-1 text-gold-300 text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
                <h3 className="font-serif text-base sm:text-lg font-medium leading-snug">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/moments"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-bold text-fern-950 shadow-md hover:bg-gold-400 transition-colors"
          >
            <span>Explore All Photos &amp; Video Reels</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
