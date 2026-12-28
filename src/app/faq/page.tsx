import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Fernway Women-Only Travel",
  description:
    "Answers to common questions about Fernway women-only group trips from Bhopal: solo travel, safety standards, room sharing, cohort size, and booking.",
  alternates: {
    canonical: "https://www.fernway.in/faq",
  },
};

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />

      <div className="flex-1 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "FAQ", href: "/faq" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 shadow-sm">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Help &amp; Clarity</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-fern-900 leading-relaxed">
              Everything you need to know before joining a small-group women-only Fernway departure.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/safety"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-white px-4 py-2 text-xs font-semibold text-fern-950 hover:bg-gold-500 transition-colors"
              >
                <span>Read Our Safety Charter</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/is-pachmarhi-safe-for-women"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-white px-4 py-2 text-xs font-semibold text-fern-950 hover:bg-gold-500 transition-colors"
              >
                <span>Is Pachmarhi Safe for Women?</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-fern-900 px-4 py-2 text-xs font-semibold text-ivory-100 hover:bg-fern-800 transition-colors"
              >
                <span>Contact Concierge</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
              </Link>
            </div>
          </div>
        </div>

        <FAQSection />
      </div>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
