import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  title: "Privacy Policy | Fernway",
  description: "What Fernway collects when you register or enquire, why, who sees it, and how to ask us to delete it.",
  alternates: { canonical: "https://www.fernway.in/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EE] text-fern-950 font-sans flex flex-col">
      <Navbar />
      <div className="flex-1 pt-28 sm:pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy", href: "/privacy" },
            ]}
          />
          <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">Privacy Policy</h1>
          <p className="text-sm text-fern-700">Last updated: 28 December 2026</p>

          <div className="space-y-6 text-[15px] leading-relaxed text-fern-900 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-fern-950 [&_h2]:mt-8 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
            <p>
              Fernway (fernway.in) runs women-only group trips from Bhopal. This page explains, in plain words, what we collect when you use
              this website, why, and what you can ask us to do with it.
            </p>

            <h2>What we collect</h2>
            <ul>
              <li><strong>When you register or enquire:</strong> your name, phone/WhatsApp number, email, city, the trip you chose and how you are joining, and anything you choose to add: emergency contact, medical conditions or allergies, food preferences and notes.</li>
              <li><strong>When you report a payment:</strong> the UPI transaction ID you enter.</li>
              <li><strong>If you use &quot;Continue with Google&quot;:</strong> only your name and email address from your Google account, used to fill in the form. We do not get your Google password or access to anything else in your account.</li>
              <li><strong>Website analytics:</strong> we use Google Analytics to count visits and see which pages people use (for example, device type, approximate location and pages viewed). It uses cookies. We do not send your name, phone or email to Google Analytics.</li>
            </ul>

            <h2>Why we use it</h2>
            <ul>
              <li>To confirm your seat, contact you on WhatsApp, phone or email about your trip, and send you the itinerary.</li>
              <li>To look after you on the trip: emergency contact and medical details are shared only with your trip leader.</li>
              <li>To understand which pages and adverts help women find us, so we can improve the website.</li>
            </ul>

            <h2>Where it is kept and who sees it</h2>
            <ul>
              <li>Registrations are stored in Fernway&apos;s own Google account (Google Sheets) and can be seen by Fernway&apos;s team.</li>
              <li>The website is hosted on Vercel. Your browser may also keep a copy of your registration on your own device.</li>
              <li>We share trip details with the hotels and transport partners only as needed to run your trip (for example, names for the room list).</li>
              <li>We do not sell your personal data, and we do not share it with anyone for their own marketing.</li>
            </ul>

            <h2>How long we keep it</h2>
            <p>
              We keep registration details for as long as we need them to run your trip and for our records afterwards. You can ask us to delete
              them at any time, unless we need to keep a record of a payment.
            </p>

            <h2>Your choices</h2>
            <ul>
              <li>Ask us what we hold about you, or ask us to correct or delete it.</li>
              <li>Ask us to stop contacting you on WhatsApp or email.</li>
              <li>Block or delete cookies in your browser settings.</li>
            </ul>

            <h2>Contact</h2>
            <p>
              WhatsApp or call <a className="underline" href="https://wa.me/917999919170">+91 79999 19170</a>, or email{" "}
              <a className="underline" href="mailto:fernwayindia@gmail.com">fernwayindia@gmail.com</a>.
            </p>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
