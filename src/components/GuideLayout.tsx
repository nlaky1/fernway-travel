import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { getWhatsAppLink } from "@/config/site";
import { TRIPS } from "@/lib/tripsData";

export interface GuideFaq {
  q: string;
  a: string;
}

interface GuideLayoutProps {
  path: string; // e.g. "/pachmarhi-in-january"
  crumb: string;
  kicker: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  updated: string; // ISO date
  faqs: GuideFaq[];
  related: { href: string; label: string }[];
  children: React.ReactNode;
}

/** Shared layout for search-intent guide pages: one intent per page, visible FAQ mirrored in FAQPage JSON-LD. */
export default function GuideLayout({ path, crumb, kicker, title, intro, image, updated, faqs, related, children }: GuideLayoutProps) {
  const url = `https://www.fernway.in${path}`;
  const trip = TRIPS.find((t) => t.id === "pachmarhi");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description: intro,
      url,
      image: `https://www.fernway.in${image.src}`,
      dateModified: updated,
      author: { "@type": "Organization", name: "Fernway", url: "https://www.fernway.in" },
      publisher: { "@type": "Organization", name: "Fernway", url: "https://www.fernway.in" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <article className="flex-1 pt-28 sm:pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Madhya Pradesh", href: "/madhya-pradesh-women-tours" }, { label: crumb }]} />

          <header className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">{kicker}</p>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">{title}</h1>
            <p className="text-sm sm:text-base text-fern-900 leading-relaxed">{intro}</p>
            <p className="text-xs text-fern-700">Updated {new Date(updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · by the Fernway team, Bhopal</p>
          </header>

          <div className="relative h-56 sm:h-80 w-full overflow-hidden rounded-3xl border border-gold-500/30 shadow-md">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
          </div>

          <div className="guide-body space-y-6 text-sm sm:text-base text-fern-900 leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:text-fern-950 [&_h2]:pt-4 [&_h3]:font-semibold [&_h3]:text-fern-950 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-gold-600 [&_a]:underline [&_a]:underline-offset-4 [&_table]:w-full [&_td]:border-b [&_td]:border-gold-500/20 [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top [&_th]:text-left [&_th]:pb-2 [&_th]:text-xs [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-fern-700">
            {children}
          </div>

          {trip && (
            <aside className="rounded-3xl bg-fern-950 text-ivory-100 p-6 sm:p-8 space-y-3 shadow-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">Women-only · from Bhopal</p>
              <p className="font-serif text-2xl">Pachmarhi with Fernway · 7–9 Jan 2027</p>
              <p className="text-sm text-ivory-100/90">
                {trip.priceNote} · {trip.seatsLeft} of {trip.seatsTotal} seats left · AC transfers from Bhopal, 2 nights at MPT Amaltas, breakfast, lunch &amp; dinner, local sightseeing jeeps and a female trip leader.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/register" className="rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-fern-950 hover:bg-gold-400">Register in 2 minutes</Link>
                <Link href={`/trips/${trip.slug}`} className="rounded-full border border-ivory-100/40 px-6 py-3 text-sm font-semibold hover:bg-white/10">See the full itinerary</Link>
                <a href={getWhatsAppLink("Hi Pallavi, I have a question about the Pachmarhi women-only trip (7–9 Jan).")} className="rounded-full border border-ivory-100/40 px-6 py-3 text-sm font-semibold hover:bg-white/10">Ask on WhatsApp</a>
              </div>
            </aside>
          )}

          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-fern-950">Questions people ask</h2>
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-white border border-gold-500/25 p-5">
                <h3 className="font-semibold text-fern-950">{f.q}</h3>
                <p className="mt-1.5 text-sm text-fern-900 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </section>

          <nav className="space-y-2" aria-label="Related guides">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fern-700">Related</p>
            <ul className="flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-block rounded-full border border-gold-500/35 bg-white px-4 py-1.5 text-xs font-medium text-fern-900 hover:border-gold-500">{r.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
