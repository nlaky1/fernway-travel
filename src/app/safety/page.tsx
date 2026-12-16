import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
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
      <div className="flex-1 pt-20">
        <SafetyCharter />
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
