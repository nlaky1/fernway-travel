import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import TripDetailClient from "@/components/TripDetailClient";
import { TRIPS, findTripBySlugOrId } from "@/lib/tripsData";

export async function generateStaticParams() {
  const params: { id: string }[] = [];
  for (const trip of TRIPS) {
    params.push({ id: trip.slug });
    if (trip.id !== trip.slug) {
      params.push({ id: trip.id });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const trip = findTripBySlugOrId(params.id);
  if (!trip) {
    return {
      title: "Trip Not Found | Fernway",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `https://www.fernway.in/trips/${trip.slug}`;

  return {
    title: trip.seoTitle,
    description: trip.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: trip.seoTitle,
      description: trip.seoDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: trip.heroImage,
          alt: trip.title,
        },
      ],
    },
  };
}

export default function TripItineraryPage({ params }: { params: { id: string } }) {
  const trip = findTripBySlugOrId(params.id);

  if (!trip) {
    notFound();
  }

  const baseUrl = "https://www.fernway.in";
  const pageUrl = `${baseUrl}/trips/${trip.slug}`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": `${pageUrl}#trip`,
        name: trip.title,
        description: trip.seoDescription,
        touristType: "Women-only small group travelers",
        provider: { "@id": `${baseUrl}/#organization` },
        itinerary: {
          "@type": "ItemList",
          numberOfItems: trip.itinerary.length,
          itemListElement: trip.itinerary.map((d) => ({
            "@type": "ListItem",
            position: d.day,
            name: d.title,
            description: d.description,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Packages",
            item: `${baseUrl}/#trips`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: trip.title,
            item: pageUrl,
          },
        ],
      },
      ...(trip.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: trip.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <Navbar />
      <TripDetailClient trip={trip} />
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
