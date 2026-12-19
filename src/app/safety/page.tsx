import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import SafetyCharter from "@/components/SafetyCharter";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Safety Charter for Women Travellers | Fernway",
  description:
    "How Fernway looks after women travellers: vetted stays, a female trip lead, round-the-clock contact, private transport and strict photo privacy.",
  alternates: {
    canonical: "https://www.fernway.in/safety",
  },
};

export default function SafetyPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EE] text-fern-950 font-sans flex flex-col">
      <Navbar />
      <div className="flex-1 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-2 space-y-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Safety Charter", href: "/safety" },
            ]}
          />
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
            Our Safety Charter for Women
          </h1>
        </div>
        <SafetyCharter />
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
