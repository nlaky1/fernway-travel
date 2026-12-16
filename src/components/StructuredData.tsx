import React from "react";
import { SITE_CONFIG } from "@/config/site";

export default function SiteStructuredData() {
  const baseUrl = "https://www.fernway.in";

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Fernway — Women Who Wander",
        description:
          "Small, founder-led women-only group trips starting from Bhopal across Madhya Pradesh, Goa, and Vietnam.",
        publisher: { "@id": `${baseUrl}/#organization` },
      },
      {
        "@type": "TravelAgency",
        "@id": `${baseUrl}/#organization`,
        name: "Fernway",
        alternateName: "Fernway — Women Who Wander",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/brand/fernway_logo_full_color.png`,
        },
        telephone: SITE_CONFIG.phone.raw,
        email: SITE_CONFIG.email.general,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhopal",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        areaServed: ["Madhya Pradesh", "India"],
        founder: { "@id": `${baseUrl}/#founder` },
        sameAs: [SITE_CONFIG.social.instagram],
      },
      {
        "@type": "Person",
        "@id": `${baseUrl}/#founder`,
        name: "Pallavi Vyas",
        jobTitle: "Founder & Trip Architect",
        worksFor: { "@id": `${baseUrl}/#organization` },
        image: `${baseUrl}/brand/pallavi_vyas.webp`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
