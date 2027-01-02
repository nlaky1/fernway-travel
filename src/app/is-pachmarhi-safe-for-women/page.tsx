import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout, { type GuideFaq } from "@/components/GuideLayout";

const PATH = "/is-pachmarhi-safe-for-women";
const TITLE = "Is Pachmarhi Safe for Women? Tips for Solo & Group Trips";
const DESC =
  "Pachmarhi is a popular family hill station, but planning matters. Practical safety tips for women, plus how a women-only group trip from Bhopal works.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `https://www.fernway.in${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `https://www.fernway.in${PATH}`, type: "article", images: ["/real-travelers/pachmarhi_mpt_courtyard.webp"] },
};

const faqs: GuideFaq[] = [
  {
    q: "Is Pachmarhi safe for women travellers?",
    a: "Pachmarhi is a busy, family-oriented hill station and many women visit it every year. As anywhere, the practical risks are isolated trails after dark, unplanned late-night travel on the ghat road and unverified stays or drivers, so plan those in advance.",
  },
  {
    q: "Is Pachmarhi safe for a solo female traveller?",
    a: "Many women travel there solo. Book a well-reviewed or government (MP Tourism) stay, use registered taxis or the official sightseeing jeeps, reach before dark, share your live location and avoid isolated spots in the evening. If you would rather not plan it alone, a women-only group trip is the easier option.",
  },
  {
    q: "How does a women-only Pachmarhi trip work with Fernway?",
    a: "The group is women only and travels with a female trip leader. Transport from Bhopal, the stay at MPT Amaltas, breakfast, lunch and dinner, and local sightseeing jeeps are all arranged in advance. The next trip is 7–9 January 2027 at ₹13,499 per woman on twin-sharing.",
  },
  {
    q: "Can I join the group if I am travelling alone?",
    a: "Yes. Most women on a group trip come alone or with one friend. You are paired with another woman on twin-sharing, and the group starts and ends in Bhopal.",
  },
];

export default function Page() {
  return (
    <GuideLayout
      path={PATH}
      crumb="Is Pachmarhi safe for women?"
      kicker="Pachmarhi guide · safety"
      title="Is Pachmarhi safe for women?"
      intro="Pachmarhi is one of Madhya Pradesh's most visited hill stations, with families, school groups and couples all year. Most safety comes down to planning a few things in advance: where you stay, how you move around and when you are out."
      image={{ src: "/real-travelers/pachmarhi_mpt_courtyard.webp", alt: "Courtyard at MPT Amaltas, Pachmarhi" }}
      updated="2026-12-28"
      faqs={faqs}
      related={[
        { href: "/safety", label: "Fernway safety charter" },
        { href: "/pachmarhi-trip-from-bhopal", label: "Pachmarhi trip from Bhopal: distance & 3-day plan" },
        { href: "/pachmarhi-in-january", label: "Pachmarhi in January: weather & packing" },
        { href: "/trips/pachmarhi-women-trip", label: "Fernway Pachmarhi trip, 7–9 Jan" },
      ]}
    >
      <h2>Practical safety tips for women in Pachmarhi</h2>
      <ul>
        <li><strong>Stay:</strong> choose a well-reviewed property or an MP Tourism (MPT) stay inside the town, not an isolated homestay you can&apos;t verify.</li>
        <li><strong>Getting there:</strong> plan to finish the ghat climb before dark, and use a known driver or a registered taxi.</li>
        <li><strong>Sightseeing:</strong> use the official local jeeps and guides for waterfalls and viewpoints, and keep to marked paths and steps.</li>
        <li><strong>Evenings:</strong> the town centre stays busy, but forest roads and viewpoints get dark and empty quickly after sunset.</li>
        <li><strong>Phone:</strong> network can be patchy in valleys. Share your plan and live location with someone at home before you head out.</li>
        <li><strong>Peak dates:</strong> New Year and long weekends are crowded. Book your stay and transport early, so you aren&apos;t searching for a room late at night.</li>
      </ul>

      <h2>Solo or with a women-only group?</h2>
      <p>
        Plenty of women travel to Pachmarhi solo. The planning load is the real issue: finding a stay you can trust, a driver, jeep bookings, and
        someone to go to Bee Falls with. A women-only group takes that planning off your plate and gives you company for the day.
      </p>

      <h2>How Fernway runs its Pachmarhi trip</h2>
      <ul>
        <li>Women-only group, with a <strong>female trip leader</strong> for the whole trip</li>
        <li>Private AC transfers from Bhopal and back, with local sightseeing jeeps in Pachmarhi</li>
        <li>Two nights at <strong>MPT Amaltas</strong>, an MP Tourism property, on twin-sharing with another woman</li>
        <li>Breakfast, lunch and dinner included, and a fixed day plan shared before the trip</li>
      </ul>
      <p>
        Read the full <Link href="/safety">Fernway safety charter</Link>. The next departure is <strong>7–9 January 2027</strong> from Bhopal, and
        women of any age, from any city, can join.
      </p>
    </GuideLayout>
  );
}
