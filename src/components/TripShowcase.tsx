"use client";

import React, { useState, useRef } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Check,
  X,
  MessageCircle,
  Sparkles,
  Send,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import LeadCaptureModal from "./LeadCaptureModal";
import { getWhatsAppLink } from "@/config/site";

interface Trip {
  id: string;
  title: string;
  destination: string;
  region: string;
  dates: string;
  duration: string;
  seatsTotal: number;
  seatsLeft: number;
  heroImage: string;
  tagline: string;
  vibe: string;
  attractions: string[];
  fitnessLevel: "Easy & Relaxed" | "Moderate & Scenic" | "Active Adventure";
  stayCategory: string;
  itinerary: {
    day: number;
    title: string;
    description: string;
    stay: string;
  }[];
  inclusions: string[];
  exclusions: string[];
}

const TRIPS: Trip[] = [
  {
    id: "pachmarhi",
    title: "Pachmarhi: Satpura Mist & MPT Heritage",
    destination: "Pachmarhi, Madhya Pradesh",
    region: "Madhya Pradesh • Starting from Bhopal",
    dates: "December 15 – 18, 2026",
    duration: "4 Days / 3 Nights",
    seatsTotal: 14,
    seatsLeft: 6,
    heroImage: "/real-travelers/pachmarhi_mpt_cottage.webp",
    tagline:
      "Starting from Bhopal, escape to the Queen of Satpura — heritage MPT bungalows, misty waterfalls, ancient caves, and golden sunsets.",
    vibe: "Satpura Hills, Heritage MPT Stays & Sisterhood Mornings",
    attractions: ["Bee Falls", "Dhoopgarh Sunset", "Pandava Caves", "Jatashankar Temple", "Handi Khoh"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "MPT Hotels & Resorts Heritage Cottages (Gond Art Suites)",
    itinerary: [
      {
        day: 1,
        title: "Bhopal Departure • Arrive in Satpura's Pine Haven",
        description:
          "Morning group departure from Bhopal in comfortable AC tempo/SUVs. Check into our heritage MPT cottages surrounded by sal forests, followed by Gond-art courtyard high tea and sisterhood welcome dinner.",
        stay: "MPT Heritage Cottage Resort, Pachmarhi",
      },
      {
        day: 2,
        title: "Bee Falls, Handi Khoh & Dhoopgarh Sunset",
        description:
          "Morning jeep ride to the cascading Bee Falls and dramatic Handi Khoh gorge. Evening ascent to Dhoopgarh — the highest point in Satpura — for a golden sunset above the clouds.",
        stay: "MPT Heritage Cottage Resort, Pachmarhi",
      },
      {
        day: 3,
        title: "Pandava Caves, Jatashankar & Bison Lodge",
        description:
          "Explore the ancient rock-cut Pandava Caves, descend into the natural rock shrine of Jatashankar, and enjoy a relaxed evening lawn bonfire with music and local stories.",
        stay: "MPT Heritage Cottage Resort, Pachmarhi",
      },
      {
        day: 4,
        title: "Morning Chai & Return to Bhopal",
        description:
          "Unhurried breakfast in the sunlit garden before our scenic drive back to Bhopal with lifelong memories.",
        stay: "Return to Bhopal",
      },
    ],
    inclusions: [
      "3 Nights twin-sharing at curated MPT Heritage Resort",
      "Private AC round-trip transfers from Bhopal + local sightseeing jeeps",
      "Daily breakfast & curated dinner feasts",
      "Dedicated female trip leader & 24/7 safety net",
    ],
    exclusions: ["Personal shopping & camera/safari entry fees", "Lunches en route"],
  },
  {
    id: "gandhi-sagar",
    title: "Gandhi Sagar: Backwaters & Ancient Rock Art",
    destination: "Gandhi Sagar, Madhya Pradesh",
    region: "Madhya Pradesh • Starting from Bhopal",
    dates: "January 19 – 22, 2027",
    duration: "4 Days / 3 Nights",
    seatsTotal: 12,
    seatsLeft: 5,
    heroImage: "/real-travelers/gandhisagar_mpt_resort_poster.webp",
    tagline:
      "Starting from Bhopal, discover Madhya Pradesh's hidden lakeside gem — serene dam backwaters, prehistoric rock paintings, and forest retreats.",
    vibe: "Lakeside Calm, Prehistoric Heritage & Boutique Nature",
    attractions: ["Gandhi Sagar Dam", "Chaturbhuj Nala Rock Art", "Hinglajgarh Fort", "Wildlife Sanctuary"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "MPT Lakeside & Forest Retreat",
    itinerary: [
      {
        day: 1,
        title: "Bhopal to Gandhi Sagar • Lakeside Twilight",
        description:
          "Depart Bhopal for the tranquil Chambal valley. Check into the hidden-gem MPT Resort by the water, followed by a sunset promenade and welcome dinner.",
        stay: "MPT Resort, Gandhi Sagar",
      },
      {
        day: 2,
        title: "Chaturbhuj Nala Rock Paintings & Dam Backwaters",
        description:
          "Guided excursion to the prehistoric Chaturbhuj Nala rock-art shelters, followed by afternoon leisure along the vast Gandhi Sagar Dam backwaters.",
        stay: "MPT Resort, Gandhi Sagar",
      },
      {
        day: 3,
        title: "Hinglajgarh Fort & Sanctuary Safari",
        description:
          "Explore the hilltop ruins of Hinglajgarh Fort and take a gentle nature drive through Gandhi Sagar Wildlife Sanctuary. Evening starlit bonfire.",
        stay: "MPT Resort, Gandhi Sagar",
      },
      {
        day: 4,
        title: "Sunrise by the Water & Return to Bhopal",
        description:
          "Serene morning breakfast overlooking the lawns before returning comfortably to Bhopal.",
        stay: "Return to Bhopal",
      },
    ],
    inclusions: [
      "3 Nights at MPT Resort Gandhi Sagar",
      "Private AC transport from Bhopal & all local excursions",
      "Daily breakfast & dinner",
      "Dedicated female trip leader throughout",
    ],
    exclusions: ["Sanctuary permit charges if applicable", "Personal expenses"],
  },
  {
    id: "goa",
    title: "Goa Coastal: Latin Quarters & Sunset Sails",
    destination: "Goa Coastal Retreat",
    region: "West Coast, India",
    dates: "February 15 – 19, 2027",
    duration: "5 Days / 4 Nights",
    seatsTotal: 14,
    seatsLeft: 4,
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=70",
    tagline:
      "Pastel-painted Portuguese lanes in Fontainhas, tranquil South Goa coves, heritage churches, and golden sunset cruises.",
    vibe: "Coastal Chic, Heritage Walks & Slow Beach Mornings",
    attractions: ["Fontainhas Latin Quarter", "Palolem & Cabo de Rama", "Old Goa Basilica", "Mandovi Sunset Cruise"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "Boutique Heritage Villa & Beachfront Resort",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa • Coastal Welcome Soirée",
        description:
          "Airport/station pickup to our curated boutique stay. Sunset beach walk followed by a coastal welcome dinner.",
        stay: "Boutique Beach Resort, South Goa",
      },
      {
        day: 2,
        title: "Fontainhas Latin Quarter & Old Goa Heritage",
        description:
          "Guided heritage walk through Panjim's colourful Fontainhas alleys, artisan bakeries, and the UNESCO churches of Old Goa.",
        stay: "Boutique Beach Resort, South Goa",
      },
      {
        day: 3,
        title: "Cabo de Rama Cliff & Palolem Secret Coves",
        description:
          "Spend the day at serene South Goa beaches, explore Cabo de Rama fort views, and enjoy a sunset Mandovi cruise.",
        stay: "Boutique Beach Resort, South Goa",
      },
      {
        day: 4,
        title: "Spice Plantation, Yoga & Farewell Gala",
        description:
          "Morning coastal yoga, aromatic Goan spice farm lunch, and a chic farewell dinner under fairy lights.",
        stay: "Boutique Beach Resort, South Goa",
      },
      {
        day: 5,
        title: "Slow Morning & Departure",
        description:
          "Breakfast by the palms and private airport transfers.",
        stay: "Departure Day",
      },
    ],
    inclusions: [
      "4 Nights in vetted boutique coastal resort",
      "Airport transfers & private AC sightseeing coach",
      "Daily breakfast, spice farm lunch & farewell dinner",
      "Dedicated female trip leader",
    ],
    exclusions: ["Flights / trains to Goa (Bhopal-Goa flight assistance provided)", "Personal shopping & water sports"],
  },
  {
    id: "vietnam",
    title: "Vietnam Heritage: Halong Karsts & Hoi An Lanterns",
    destination: "Vietnam Heritage & Halong Bay",
    region: "Southeast Asia",
    dates: "March 14 – 20, 2027",
    duration: "7 Days / 6 Nights",
    seatsTotal: 12,
    seatsLeft: 4,
    heroImage: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=70",
    tagline:
      "Overnight 5★ suite cruise among emerald karst towers in Halong Bay, Ba Na Hills Golden Bridge, and candlelit Hoi An lantern walks.",
    vibe: "Heritage Elegance, Emerald Bays & Silk Lantern Magic",
    attractions: ["Halong Bay 5★ Cruise", "Hoi An Lantern Town", "Ba Na Hills Golden Bridge", "Hanoi Old Quarter"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "5★ Luxury Overnight Cruise & Boutique Heritage Resorts",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Hanoi • Old Quarter & Egg Coffee",
        description:
          "VIP arrival transfers. Afternoon walking tour of Hanoi's French Quarter, Hoan Kiem Lake, and traditional Vietnamese egg coffee tasting.",
        stay: "Boutique Heritage Hotel, Hanoi",
      },
      {
        day: 2,
        title: "Halong Bay Overnight 5★ Luxury Cruise",
        description:
          "Board our private luxury cruise ship sailing past limestone karsts. Kayaking, sunset deck cocktails, and gourmet seafood dinner.",
        stay: "5★ Luxury Cruise Suite, Halong Bay",
      },
      {
        day: 3,
        title: "Sunrise Tai Chi & Flight to Da Nang / Hoi An",
        description:
          "Morning Tai Chi on the upper deck before disembarking and flying to Da Nang. Transfer to lantern-lit Hoi An.",
        stay: "Riverside Silk Boutique Resort, Hoi An",
      },
      {
        day: 4,
        title: "Hoi An Lantern Workshops & Tailor Walk",
        description:
          "Private lantern-making workshop, custom silk tailoring stroll, and sunset boat ride on the Thu Bon River.",
        stay: "Riverside Silk Boutique Resort, Hoi An",
      },
      {
        day: 5,
        title: "Ba Na Hills Golden Bridge & Coconut Forest",
        description:
          "Walk across the iconic Golden Bridge held by colossal stone hands and ride bamboo basket boats in Bay Mau.",
        stay: "Riverside Silk Boutique Resort, Hoi An",
      },
      {
        day: 6,
        title: "My Son / Marble Mountains & Farewell Feast",
        description:
          "Explore Marble Mountains pagodas followed by a curated Vietnamese farewell dinner.",
        stay: "Riverside Silk Boutique Resort, Hoi An",
      },
      {
        day: 7,
        title: "Departure from Da Nang",
        description:
          "Leisurely breakfast and transfers to Da Nang International Airport.",
        stay: "Departure Day",
      },
    ],
    inclusions: [
      "6 Nights in 5★ cruise suites & boutique heritage resorts",
      "Internal flight from Hanoi to Da Nang",
      "Daily breakfasts & 4 curated dinners",
      "Dedicated female tour lead from India",
    ],
    exclusions: ["International flights", "Vietnam e-Visa"],
  },
  {
    id: "chanderi",
    title: "Chanderi: Royal Forts & Handloom Silk",
    destination: "Chanderi, Madhya Pradesh",
    region: "Madhya Pradesh • Starting from Bhopal",
    dates: "Upcoming 2027 • Custom & Group",
    duration: "3 Days / 2 Nights",
    seatsTotal: 14,
    seatsLeft: 6,
    heroImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=70",
    tagline:
      "Starting from Bhopal, explore Chanderi Fort, Badal Mahal Gate, centuries-old stepwells, and meet master Chanderi silk weavers.",
    vibe: "Royal Architecture, Handloom Craft & Quiet Heritage",
    attractions: ["Chanderi Fort", "Badal Mahal Gate", "Silk Weavers' Village", "Koshak Mahal", "Kati Ghati"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "Heritage Haveli & MPT Kila Kothi",
    itinerary: [
      {
        day: 1,
        title: "Bhopal to Chanderi • Koshak Mahal & Sunset",
        description:
          "Morning departure from Bhopal. Check into our heritage stay, visit Koshak Mahal and Raja Rani Mahal, and enjoy Bundelkhandi hospitality.",
        stay: "MPT Kila Kothi / Heritage Stay, Chanderi",
      },
      {
        day: 2,
        title: "Chanderi Fort, Badal Mahal & Silk Looms",
        description:
          "Walk up to Chanderi Fort for sweeping town views, visit Badal Mahal Gate and Battisi Baori, and spend an afternoon with master Chanderi saree weavers.",
        stay: "MPT Kila Kothi / Heritage Stay, Chanderi",
      },
      {
        day: 3,
        title: "Kati Ghati & Return to Bhopal",
        description:
          "Morning visit to the rock-cut Kati Ghati gateway before our comfortable drive back to Bhopal.",
        stay: "Return to Bhopal",
      },
    ],
    inclusions: [
      "2 Nights twin-sharing heritage stay",
      "Private AC transfers from Bhopal",
      "Guided heritage & weaver village walks",
      "Dedicated female trip leader",
    ],
    exclusions: ["Personal saree/handloom shopping", "Lunches en route"],
  },
  {
    id: "ujjain",
    title: "Ujjain: Sacred Mahakal Lok & Shipra Aarti",
    destination: "Ujjain, Madhya Pradesh",
    region: "Madhya Pradesh • Starting from Bhopal",
    dates: "Upcoming 2027 • Custom & Group",
    duration: "3 Days / 2 Nights",
    seatsTotal: 14,
    seatsLeft: 8,
    heroImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=70",
    tagline:
      "Starting from Bhopal, experience peaceful darshan at Mahakaleshwar Jyotirlinga, the grand Mahakal Lok Corridor, and Shipra Aarti.",
    vibe: "Sacred Heritage, Soulful Aarti & Safe Group Darshan",
    attractions: ["Mahakaleshwar Temple", "Mahakal Lok Corridor", "Ram Ghat Aarti", "Kal Bhairav", "Sandipani Ashram"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "Vetted Boutique Hotel / MPT Avantika",
    itinerary: [
      {
        day: 1,
        title: "Bhopal to Ujjain • Mahakal Lok Evening",
        description:
          "Depart Bhopal in AC coaches. Check in, rest, and stroll through the illuminated sculptures of the Mahakal Lok Corridor at dusk.",
        stay: "Vetted Boutique Stay, Ujjain",
      },
      {
        day: 2,
        title: "Mahakaleshwar Darshan, Sandipani Ashram & Ram Ghat",
        description:
          "Assisted Mahakaleshwar darshan, followed by visits to Kal Bhairav Temple, Sandipani Ashram, and Ved Shala. Evening Shipra Aarti at Ram Ghat.",
        stay: "Vetted Boutique Stay, Ujjain",
      },
      {
        day: 3,
        title: "Harsiddhi Temple & Return to Bhopal",
        description:
          "Morning visit to Harsiddhi Shaktipeeth and local Malwa breakfast before returning to Bhopal.",
        stay: "Return to Bhopal",
      },
    ],
    inclusions: [
      "2 Nights vetted boutique stay",
      "Private AC round-trip transfers from Bhopal",
      "Daily breakfast & sattvic/local dinners",
      "Dedicated female trip coordinator",
    ],
    exclusions: ["VIP darshan tickets if opted", "Personal offerings"],
  },
  {
    id: "maheshwar",
    title: "Maheshwar: Ahilya Fort & Narmada Ghats",
    destination: "Maheshwar, Madhya Pradesh",
    region: "Madhya Pradesh • Starting from Bhopal",
    dates: "Upcoming 2027 • Custom & Group",
    duration: "3 Days / 2 Nights",
    seatsTotal: 14,
    seatsLeft: 6,
    heroImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=70",
    tagline:
      "Starting from Bhopal, unwind by the sacred Narmada Ghats, walk inside Ahilya Fort, and witness authentic Maheshwari handloom weaving.",
    vibe: "Riverside Serenity, Holkar Heritage & Handloom Craft",
    attractions: ["Ahilya Fort & Palace", "Narmada Sunset Boat", "Rehwa Handlooms", "Sahasradhara Rapids"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "Riverside Heritage Retreat",
    itinerary: [
      {
        day: 1,
        title: "Bhopal to Maheshwar • Sunset on the Narmada",
        description:
          "Scenic drive from Bhopal to Maheshwar. Check in and take a tranquil evening boat ride on the Narmada river past illuminated stone ghats.",
        stay: "Riverside Heritage Retreat, Maheshwar",
      },
      {
        day: 2,
        title: "Ahilya Fort, Rehwa Society & Sahasradhara",
        description:
          "Guided tour of Ahilya Bai Holkar's historic fort and temples, visit the Rehwa Society handloom weavers, and watch the Narmada cascade at Sahasradhara.",
        stay: "Riverside Heritage Retreat, Maheshwar",
      },
      {
        day: 3,
        title: "Ghat Morning Chai & Return to Bhopal",
        description:
          "Peaceful sunrise along the ghats, local Malwa breakfast, and comfortable drive back to Bhopal.",
        stay: "Return to Bhopal",
      },
    ],
    inclusions: [
      "2 Nights riverside stay",
      "Private AC transfers from Bhopal",
      "Narmada boat ride & guided fort walk",
      "Dedicated female trip leader",
    ],
    exclusions: ["Handloom purchases", "Personal expenses"],
  },
];

export default function TripShowcase() {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [queryDestination, setQueryDestination] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollRail = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.min(380, el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section id="trips" className="py-14 sm:py-20 bg-white relative border-b border-gold-500/15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Horizontal Scroll Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
              <span>✦ All 2026–2027 Tour Packages • Starting Hub: Bhopal ✦</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-fern-900">
              Explore All Curated Packages
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-fern-700 font-light leading-relaxed">
              Swipe or scroll horizontally to explore all 7 women-only packages in one go — capped at 8 to 14 travelers. Request an itinerary or send a query for any destination.
            </p>
          </div>

          {/* Desktop/Tablet Scroll Buttons */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <span className="text-[11px] font-medium text-fern-600 mr-1 hidden sm:inline">
              {TRIPS.length} Packages • Scroll →
            </span>
            <button
              onClick={() => scrollRail("left")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/35 bg-ivory-50 text-fern-900 hover:bg-gold-500 hover:text-fern-950 transition-colors shadow-sm cursor-pointer"
              aria-label="Scroll packages left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollRail("right")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/35 bg-ivory-50 text-fern-900 hover:bg-gold-500 hover:text-fern-950 transition-colors shadow-sm cursor-pointer"
              aria-label="Scroll packages right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Smooth Native Horizontal Scrollable Package Rail (Zero GPU-Heavy Blur/Filter Lag) */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {TRIPS.map((trip) => (
            <div
              key={trip.id}
              className="w-[84vw] sm:w-[340px] lg:w-[360px] flex-shrink-0 snap-start rounded-2xl border border-gold-500/25 bg-ivory-50 overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              {/* Trip Photo Banner with Badges */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-fern-900">
                <img
                  src={trip.heroImage}
                  alt={trip.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-ivory-100 border border-white/15">
                    {trip.duration}
                  </span>
                  <span className="rounded-full bg-gold-500 px-2.5 py-1 text-[11px] font-semibold text-fern-950 shadow-sm">
                    {trip.seatsLeft} spots left
                  </span>
                </div>

                {/* Bottom Photo Title */}
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <div className="flex items-center gap-1 text-gold-300 text-[10px] font-medium uppercase tracking-wider mb-0.5">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{trip.region}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-white tracking-wide leading-snug line-clamp-2">
                    {trip.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-fern-800/90 leading-relaxed font-light mb-3 line-clamp-2">
                    {trip.tagline}
                  </p>

                  {/* Specific Attractions Pills */}
                  <div className="mb-3.5">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-700 block mb-1.5">
                      Attractions:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {trip.attractions.slice(0, 4).map((attr, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-fern-800 border border-gold-500/25"
                        >
                          ✦ {attr}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 py-2.5 border-y border-gold-500/20 text-[11px] text-fern-800">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold-500 flex-shrink-0" />
                      <span className="truncate">{trip.dates}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-gold-500 flex-shrink-0" />
                      <span>8–{trip.seatsTotal} Women</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons: Itinerary + Query Generation + WhatsApp */}
                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedTrip(trip)}
                      className="flex-1 rounded-full border border-fern-800/30 bg-white py-2 px-3 text-xs font-semibold text-fern-900 hover:bg-fern-800 hover:text-white transition-colors cursor-pointer"
                    >
                      View Itinerary
                    </button>

                    <button
                      onClick={() => setQueryDestination(`${trip.destination} (${trip.dates})`)}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-gold-500 py-2 px-3 text-xs font-semibold text-fern-950 hover:bg-gold-400 transition-colors cursor-pointer"
                    >
                      <Send className="h-3 w-3" />
                      <span>Send Query</span>
                    </button>
                  </div>

                  <a
                    href={getWhatsAppLink(
                      `Hi Pallavi, I'd love to enquire about ${trip.title} (${trip.dates})!`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 py-2 px-4 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Cohort Note */}
        <div className="mt-8 rounded-2xl bg-fern-50 border border-gold-500/25 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <Sparkles className="h-5 w-5 text-gold-500 flex-shrink-0 hidden sm:block" />
            <p className="text-xs sm:text-sm text-fern-800 font-light">
              <strong className="font-semibold text-fern-950">Travelling with a mother, sister, or best friend?</strong> Ask Pallavi about custom women-only dates from Bhopal for Chanderi, Ujjain, or Maheshwar.
            </p>
          </div>
          <button
            onClick={() => setQueryDestination("Pachmarhi, Madhya Pradesh (15 – 18 Dec 2026)")}
            className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full bg-fern-900 text-ivory-100 px-5 py-2.5 text-xs font-semibold hover:bg-fern-800 transition-colors cursor-pointer"
          >
            <span>Generate Custom Query</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Itinerary Deep-Dive Modal */}
      {selectedTrip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-ivory-100 border border-gold-500/40 shadow-2xl">
            {/* Modal Header Banner */}
            <div className="relative h-56 sm:h-64 w-full">
              <img
                src={selectedTrip.heroImage}
                alt={selectedTrip.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fern-950 via-fern-950/40 to-transparent" />
              <button
                onClick={() => setSelectedTrip(null)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-gold-500 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-gold-300 font-medium">
                  {selectedTrip.region} • {selectedTrip.dates}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mt-1">
                  {selectedTrip.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Stay & Attractions Info */}
              <div className="rounded-xl bg-white p-4 border border-gold-500/20 space-y-2">
                <p className="text-xs text-fern-800">
                  <strong className="font-semibold text-fern-950">Accommodation Standard:</strong>{" "}
                  {selectedTrip.stayCategory}
                </p>
                <p className="text-xs text-fern-800">
                  <strong className="font-semibold text-fern-950">Specific Attractions Covered:</strong>{" "}
                  {selectedTrip.attractions.join(" • ")}
                </p>
              </div>

              {/* Day-by-Day Itinerary */}
              <div>
                <h4 className="font-serif text-xl font-medium text-fern-900 mb-4 border-b border-gold-500/20 pb-2">
                  Day-by-Day Journey
                </h4>
                <div className="space-y-4">
                  {selectedTrip.itinerary.map((day) => (
                    <div
                      key={day.day}
                      className="rounded-xl bg-white p-4 border border-gold-500/15 shadow-sm"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="rounded-full bg-gold-500/20 text-gold-700 font-semibold px-2.5 py-0.5 text-[11px]">
                          Day {day.day}
                        </span>
                        <h5 className="font-serif text-base font-semibold text-fern-900">
                          {day.title}
                        </h5>
                      </div>
                      <p className="text-xs text-fern-700 font-light leading-relaxed mt-1">
                        {day.description}
                      </p>
                      <p className="text-[11px] text-sage-700 font-medium mt-2">
                        🏡 Stay: {day.stay}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-sage-50 p-4 border border-sage-200">
                  <h5 className="font-serif text-base font-medium text-fern-900 mb-2">
                    What’s Included
                  </h5>
                  <ul className="space-y-1.5 text-xs text-fern-800 font-light">
                    {selectedTrip.inclusions.map((inc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white p-4 border border-gold-500/20">
                  <h5 className="font-serif text-base font-medium text-fern-900 mb-2">
                    Not Included
                  </h5>
                  <ul className="space-y-1.5 text-xs text-fern-700 font-light">
                    {selectedTrip.exclusions.map((exc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-fern-400">•</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Query Generation & Booking Footer (No Prices) */}
              <div className="mt-6 pt-5 border-t border-gold-500/20 flex flex-wrap items-center justify-between gap-4 bg-fern-50 p-4 rounded-2xl">
                <div>
                  <p className="text-[11px] text-fern-600 uppercase tracking-wider">
                    Curated Women-Only Package
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-semibold text-fern-900">
                    {selectedTrip.dates}
                  </p>
                  <p className="text-[11px] text-fern-600">
                    Small cohort of 8–{selectedTrip.seatsTotal} women • Only {selectedTrip.seatsLeft} spots left
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => {
                      const dest = `${selectedTrip.destination} (${selectedTrip.dates})`;
                      setSelectedTrip(null);
                      setQueryDestination(dest);
                    }}
                    className="rounded-full bg-gold-500 px-5 py-3 text-xs sm:text-sm font-semibold text-fern-950 shadow-md hover:bg-gold-400 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Query &amp; Get Quote</span>
                  </button>

                  <a
                    href={getWhatsAppLink(
                      `Hi Pallavi, I would like to enquire about ${selectedTrip.title} (${selectedTrip.dates})`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-emerald-700 px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-emerald-800 transition-colors flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Query Generation Modal */}
      <LeadCaptureModal
        isOpen={Boolean(queryDestination)}
        onClose={() => setQueryDestination(null)}
        destinationPref={queryDestination || "Pachmarhi, Madhya Pradesh (15 – 18 Dec 2026)"}
      />
    </section>
  );
}
