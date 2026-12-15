export interface Trip {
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

export const TRIPS: Trip[] = [
  {
    id: "pachmarhi",
    title: "Pachmarhi: Satpura Mist & MPT Amaltas",
    destination: "Pachmarhi, Madhya Pradesh",
    region: "Madhya Pradesh • Starting from Bhopal",
    dates: "January 7 – 9, 2027",
    duration: "3 Days / 2 Nights",
    seatsTotal: 20,
    seatsLeft: 6,
    heroImage: "/real-travelers/pachmarhi_mpt_cottage.webp",
    tagline:
      "Starting from Bhopal, escape to the Queen of Satpura — stay at MPT Amaltas, explore misty waterfalls, ancient caves, and golden sunsets.",
    vibe: "Satpura Hills, MPT Amaltas & Sisterhood Mornings",
    attractions: ["Bee Falls", "Dhoopgarh Sunset", "Pandava Caves", "Jatashankar Temple", "Handi Khoh"],
    fitnessLevel: "Easy & Relaxed",
    stayCategory: "MPT Amaltas, Pachmarhi (Heritage Cottages & Gond Art Suites)",
    itinerary: [
      {
        day: 1,
        title: "Jan 7 • Bhopal Departure & Pandava Caves",
        description:
          "Morning departure from Bhopal in comfortable AC coaches. Check into MPT Amaltas surrounded by sal forests, visit the rock-cut Pandava Caves, and enjoy a cozy evening welcome dinner.",
        stay: "MPT Amaltas, Pachmarhi",
      },
      {
        day: 2,
        title: "Jan 8 • Bee Falls, Handi Khoh & Dhoopgarh Sunset",
        description:
          "Morning jeep ride to the cascading Bee Falls and dramatic Handi Khoh gorge. Evening ascent to Dhoopgarh — the highest point in Satpura — for a golden sunset above the clouds, followed by a lawn bonfire.",
        stay: "MPT Amaltas, Pachmarhi",
      },
      {
        day: 3,
        title: "Jan 9 • Jatashankar & Return to Bhopal",
        description:
          "Unhurried breakfast at MPT Amaltas, morning visit to Jatashankar cave shrine, and scenic drive back to Bhopal with lifelong memories.",
        stay: "Return to Bhopal",
      },
    ],
    inclusions: [
      "2 Nights twin-sharing at curated MPT Amaltas, Pachmarhi",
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
    seatsTotal: 20,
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
    seatsTotal: 20,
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
    seatsTotal: 20,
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
    seatsTotal: 20,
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
