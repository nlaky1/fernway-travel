"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";
import { TOUR_PACKAGES_LIST, ContactInquiry } from "@/lib/fernwayTypes";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Camera,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destinationInterest, setDestinationInterest] = useState(TOUR_PACKAGES_LIST[0]);
  const [subject, setSubject] = useState("Trip Inquiry & Itinerary");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedInquiry, setSubmittedInquiry] = useState<ContactInquiry | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          destinationInterest,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to send your message. Please try again.");
        setIsSubmitting(false);
        return;
      }

      const inquiry: ContactInquiry = data.contact;
      try {
        const existing = JSON.parse(localStorage.getItem("fernway_contacts") || "[]");
        existing.unshift(inquiry);
        localStorage.setItem("fernway_contacts", JSON.stringify(existing));
      } catch {
        // ignore localStorage errors
      }

      setSubmittedInquiry(inquiry);
    } catch {
      setErrorMsg("Network error. Please try again or reach out on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans selection:bg-gold-500 selection:text-white flex flex-col">
      <Navbar />

      <section className="flex-1 pt-32 sm:pt-36 pb-20 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-96 h-96 rounded-full bg-sage-500/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-fern-800 shadow-sm mb-3">
              <Sparkles className="h-3.5 w-3.5 text-gold-500" />
              <span>Personal Travel Concierge</span>
              <span className="text-gold-500">✦</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Let&apos;s Plan Your Next{" "}
              <span className="italic font-light text-gold-600">Journey Together</span>
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-fern-700 font-light leading-relaxed">
              Have questions about room sharing, safety protocols, custom women&apos;s group dates from Bhopal, or upcoming itineraries? Reach out to Pallavi and the Fernway team directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Contact Cards & Editorial Photos */}
            <div className="lg:col-span-5 space-y-5">
              {/* Concierge Host Portrait Card */}
              <div className="rounded-2xl bg-white border border-gold-500/25 p-4 shadow-md flex items-center gap-4">
                <img
                  src="/brand/pallavi_vyas.webp"
                  alt="Pallavi Vyas — Founder & Trip Architect"
                  className="h-20 w-20 rounded-2xl object-cover border border-gold-400/60 flex-shrink-0"
                />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold-700 font-semibold block">
                    ✦ Your Trip Host ✦
                  </span>
                  <h3 className="font-serif text-xl font-medium text-fern-950">
                    Pallavi Vyas
                  </h3>
                  <p className="text-xs text-fern-700 font-light mt-0.5 leading-relaxed">
                    Founder • Personally assisting with itineraries, safety briefings &amp; Bhopal departures.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-gold-500/25 p-6 shadow-md space-y-5">
                <h2 className="font-serif text-2xl font-medium text-fern-950 border-b border-gold-500/15 pb-3">
                  Concierge Desk
                </h2>

                <div className="space-y-4 text-xs sm:text-sm text-fern-800">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory-100 border border-gold-500/25 text-gold-700 flex-shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-fern-950">Primary Starting Hub</p>
                      <p className="text-xs text-fern-700 font-light mt-0.5">
                        Bhopal, Madhya Pradesh • Traveling India &amp; Beyond
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory-100 border border-gold-500/25 text-gold-700 flex-shrink-0">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-fern-950">Call / Concierge Line</p>
                      <a
                        href={`tel:${SITE_CONFIG.phone.raw}`}
                        className="text-xs text-fern-700 hover:text-gold-700 transition-colors mt-0.5 block"
                      >
                        {SITE_CONFIG.phone.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex-shrink-0">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-fern-950">WhatsApp with Pallavi</p>
                      <a
                        href={getWhatsAppLink()}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium text-emerald-700 hover:underline mt-0.5 block"
                      >
                        Message {SITE_CONFIG.phone.display} →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory-100 border border-gold-500/25 text-gold-700 flex-shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-fern-950">Email Inquiries</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email.general}`}
                        className="text-xs text-fern-700 hover:text-gold-700 transition-colors mt-0.5 block"
                      >
                        {SITE_CONFIG.email.general}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory-100 border border-gold-500/25 text-gold-700 flex-shrink-0">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-fern-950">Response Hours</p>
                      <p className="text-xs text-fern-700 font-light mt-0.5">
                        Monday – Sunday • 9:30 AM to 8:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gold-500/15 flex items-center justify-between">
                  <span className="text-xs text-fern-700">Follow our trip diaries:</span>
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ivory-100 px-3 py-1.5 text-xs font-medium text-fern-900 border border-gold-500/25 hover:bg-gold-500 hover:text-fern-950 transition-colors"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>{SITE_CONFIG.social.instagramHandle}</span>
                  </a>
                </div>
              </div>

              {/* Sisterhood Moments Photo Strip */}
              <div className="rounded-2xl bg-white border border-gold-500/25 p-4 shadow-md">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-700 font-semibold block mb-2.5">
                  ✦ Glimpses from Our Journeys ✦
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="relative h-24 rounded-xl overflow-hidden border border-gold-500/20">
                    <img
                      src="/real-travelers/pachmarhi_mpt_cottage.webp"
                      alt="Pachmarhi MPT Heritage Resort"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="relative h-24 rounded-xl overflow-hidden border border-gold-500/20">
                    <img
                      src="/real-travelers/kashmir_tulip_sisters.webp"
                      alt="Fernway Sisterhood Cohort"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="relative h-24 rounded-xl overflow-hidden border border-gold-500/20">
                    <img
                      src="/real-travelers/resort_terrace_view.webp"
                      alt="Boutique Resort Terrace"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-gold-500/30 p-6 sm:p-8 shadow-xl">
              {!submittedInquiry ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-gold-500/15 pb-3">
                    <h2 className="font-serif text-2xl font-medium text-fern-950">
                      Send Us a Message
                    </h2>
                    <p className="text-xs text-fern-600 mt-0.5">
                      We usually reply within a few hours with tailored details.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Meera Joshi"
                        className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-2.5 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-2.5 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="meera@example.com"
                        className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-2.5 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                        Package of Interest
                      </label>
                      <select
                        value={destinationInterest}
                        onChange={(e) => setDestinationInterest(e.target.value)}
                        className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-2.5 text-sm text-fern-950 focus:border-gold-500 focus:outline-none"
                      >
                        {TOUR_PACKAGES_LIST.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                        <option value="Custom Women's Group">Custom Women&apos;s Group</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-2.5 text-sm text-fern-950 focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask us anything about itineraries, departure from Bhopal, room sharing, or safety..."
                      className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-2.5 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-fern-900 py-3.5 px-6 text-sm font-semibold text-ivory-100 shadow-lg hover:bg-fern-800 transition-colors flex items-center justify-center gap-2 border border-gold-500/40 cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-gold-400" />
                    <span>{isSubmitting ? "Sending Message..." : "Send Message"}</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 border-2 border-emerald-500">
                    <CheckCircle2 className="h-9 w-9 text-emerald-600" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-gold-700 font-semibold block">
                    ✦ Message Received ({submittedInquiry.id}) ✦
                  </span>
                  <h2 className="font-serif text-3xl font-medium text-fern-950">
                    Thank You, {submittedInquiry.name}!
                  </h2>
                  <p className="text-xs sm:text-sm text-fern-700 max-w-md mx-auto leading-relaxed">
                    Your inquiry regarding <strong>{submittedInquiry.destinationInterest}</strong> has been logged. Pallavi or our concierge team will get back to you shortly.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={getWhatsAppLink(
                        `Hi Pallavi! I just sent a contact inquiry (${submittedInquiry.id}) about ${submittedInquiry.destinationInterest}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Follow Up on WhatsApp</span>
                    </a>
                    <button
                      onClick={() => {
                        setSubmittedInquiry(null);
                        setName("");
                        setEmail("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="w-full sm:w-auto rounded-full border border-fern-800/30 bg-white px-6 py-3 text-xs font-semibold text-fern-900 hover:bg-ivory-100 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
