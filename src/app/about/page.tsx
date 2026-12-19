import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import FoundersStory from "@/components/FoundersStory";
import BrandPillars from "@/components/BrandPillars";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Pallavi Vyas & Our Story | Fernway Women-Only Travel",
  description:
    "Meet Pallavi Vyas, founder of Fernway (18+ years leadership at Deloitte, PwC & EY), and discover the story and 4 pillars behind Bhopal's women-only travel community.",
  alternates: {
    canonical: "https://www.fernway.in/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />
      <div className="flex-1 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-2 space-y-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About & Our Story", href: "/about" },
            ]}
          />
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
            About Fernway &amp; Pallavi Vyas
          </h1>
        </div>
        <FoundersStory />
        <BrandPillars />
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
