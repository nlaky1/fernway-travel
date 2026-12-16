import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FoundersStory from "@/components/FoundersStory";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Pallavi Vyas & Fernway | Women-Only Travel from Bhopal",
  description:
    "Meet Pallavi Vyas, founder of Fernway, a women-only travel collective from Bhopal: why she started it and how she personally plans every small-group trip.",
  alternates: {
    canonical: "https://www.fernway.in/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex flex-col">
      <Navbar />
      <div className="flex-1 pt-20">
        <FoundersStory />
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
