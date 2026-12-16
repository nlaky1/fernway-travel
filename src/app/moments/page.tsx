import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RealSisterhoodGallery from "@/components/RealSisterhoodGallery";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Real Sisterhood Photos & Video Reels | Fernway",
  description:
    "Candid photos and video reels from Fernway women-only departures: Pachmarhi MPT Amaltas, Gandhi Sagar, Goa sunsets, and Vietnam cruises.",
  alternates: {
    canonical: "https://www.fernway.in/moments",
  },
};

export default function MomentsPage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-fern-950 font-sans selection:bg-gold-500 selection:text-white flex flex-col">
      <Navbar />
      <div className="pt-24 sm:pt-28 container mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white border border-gold-500/35 px-4 py-2 text-xs sm:text-sm font-semibold text-fern-950 shadow-sm hover:bg-gold-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
      <div className="flex-1 -mt-8">
        <RealSisterhoodGallery />
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
