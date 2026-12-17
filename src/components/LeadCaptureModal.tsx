"use client";

import React, { useState, useEffect } from "react";
import { X, Sparkles, CheckCircle2, MessageCircle, ArrowRight, Gift } from "lucide-react";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationPref?: string;
}

export default function LeadCaptureModal({
  isOpen,
  onClose,
  destinationPref = "Pachmarhi, Madhya Pradesh (7 – 9 Jan 2027)",
}: LeadCaptureModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(destinationPref);
  const [travelTimeline, setTravelTimeline] = useState("Jan – Mar 2027");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    if (destinationPref) {
      setSelectedDestination(destinationPref);
    }
  }, [destinationPref]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save lead to localStorage
    try {
      const existingLeads = JSON.parse(localStorage.getItem("fernway_leads") || "[]");
      existingLeads.push({
        name,
        email,
        phone,
        destination: selectedDestination,
        timeline: travelTimeline,
        date: new Date().toISOString(),
      });
      localStorage.setItem("fernway_leads", JSON.stringify(existingLeads));
    } catch {
      // ignore
    }

    // Also send the query to the server (Google Sheet); localStorage above stays as a backup
    let saved = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject: "Trip query (website modal)",
          destinationInterest: selectedDestination,
          message: `Trip query for ${selectedDestination}. Preferred timeline: ${travelTimeline}.`,
          source: "website-query-modal",
        }),
      });
      saved = res.ok;
    } catch {
      saved = false;
    }
    setSaveFailed(!saved);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const destinationsList = [
    "Pachmarhi, Madhya Pradesh (7 – 9 Jan 2027)",
    "Gandhi Sagar, Madhya Pradesh (19 – 22 Jan 2027)",
    "Goa Coastal Retreat (15 – 19 Feb 2027)",
    "Vietnam Heritage & Halong Bay (14 – 20 Mar 2027)",
    "Chanderi Heritage & Silk (Madhya Pradesh)",
    "Ujjain Spiritual & Mahakal Lok (Madhya Pradesh)",
    "Maheshwar Ahilya Fort & Narmada (Madhya Pradesh)",
  ];

  const whatsappMessage = `Hi Pallavi! I just submitted a trip query on Fernway for *${selectedDestination}*. My name is ${name || "Travel Sister"}. I'd love to receive the full itinerary and package details!`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-fern-950/80 backdrop-blur-md animate-in fade-in duration-300">
      {/* Background Dismiss Area */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card - 100% Mobile Optimized with max-height & overflow scrolling */}
      <div className="relative w-full max-w-lg max-h-[92dvh] sm:max-h-[90vh] flex flex-col rounded-3xl bg-[#FAF7F2] border-2 border-gold-400 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-300 cut-paper-3 text-fern-950">
        
        {/* Top Fixed Header Accent */}
        <div className="flex-shrink-0 bg-gradient-to-r from-fern-900 via-fern-800 to-fern-900 px-4 sm:px-6 py-3 sm:py-3.5 text-ivory-100 flex items-center justify-between border-b border-gold-500/30">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-gold-400 animate-ping" />
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-gold-300 font-semibold truncate">
              ✦ VIP Sisterhood Privilege ✦
            </span>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-full p-1 text-ivory-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 overscroll-contain p-4 sm:p-6 md:p-8">
          {!isSubmitted ? (
            <div>
              {/* Header Icon & Title */}
              <div className="text-center mb-4 sm:mb-6">
                <div className="mx-auto mb-2.5 sm:mb-3 flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-gold-100 border border-gold-300 text-gold-700 shadow-inner">
                  <Gift className="h-5 w-5 sm:h-6 sm:w-6 text-gold-600 animate-bounce" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-medium text-fern-950 leading-tight">
                  Catch a Petal, Request Your Itinerary
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-fern-700 font-light leading-relaxed max-w-sm mx-auto">
                  Share your details below to receive our curated <strong>2026–2027 Journey Dossier</strong> and priority early-bird access.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-fern-800 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-xl border border-gold-500/30 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-fern-950 placeholder-fern-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 shadow-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-fern-800 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-gold-500/30 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-fern-950 placeholder-fern-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-fern-800 mb-1">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-gold-500/30 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-fern-950 placeholder-fern-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-fern-800 mb-1">
                      Dream Destination
                    </label>
                    <select
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      className="w-full rounded-xl border border-gold-500/30 bg-white px-3 py-2.5 text-xs sm:text-sm text-fern-950 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 shadow-sm"
                    >
                      {destinationsList.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-fern-800 mb-1">
                      Travel Window
                    </label>
                    <select
                      value={travelTimeline}
                      onChange={(e) => setTravelTimeline(e.target.value)}
                      className="w-full rounded-xl border border-gold-500/30 bg-white px-3 py-2.5 text-xs sm:text-sm text-fern-950 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 shadow-sm"
                    >
                      <option value="April – June 2026">April – June 2026 (Summer)</option>
                      <option value="July – Sept 2026">July – Sept 2026 (Monsoon)</option>
                      <option value="Oct – Dec 2026">Oct – Dec 2026 (Autumn/Winter)</option>
                      <option value="2027 Planning">Early 2027</option>
                    </select>
                  </div>
                </div>

                {/* Reassurance Note */}
                <div className="rounded-xl bg-ivory-200/60 p-2.5 sm:p-3 text-[10px] sm:text-[11px] text-fern-700 font-light flex items-start gap-2 border border-gold-500/15">
                  <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold-600 flex-shrink-0 mt-0.5" />
                  <span className="leading-tight">
                    No spam ever. We respect your inbox and send only verified women-only itineraries, packing essentials, and secret retreat previews.
                  </span>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full relative group rounded-full bg-fern-900 py-3 sm:py-3.5 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-ivory-100 shadow-xl hover:bg-fern-800 active:scale-98 transition-all flex items-center justify-center gap-2 border border-gold-500/40 cursor-pointer"
                >
                  <span className="text-gold-400 font-serif text-sm sm:text-base">✦</span>
                  <span>
                    {isSubmitting ? "Sending Query..." : "Send Query & Get Itinerary"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          ) : (
            /* Success State */
            <div className="text-center py-2 sm:py-4 space-y-3.5 sm:space-y-4">
              <div className="mx-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-700 shadow-md">
                <CheckCircle2 className="h-8 w-8 sm:h-9 sm:w-9 text-emerald-600 animate-in zoom-in duration-300" />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-gold-600 font-semibold block">
                  ✦ PRIVILEGE CODE GENERATED ✦
                </span>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-medium text-fern-950">
                  Welcome to the Sisterhood, {name || "Traveler"}!
                </h3>
              </div>

              {/* Digital Inquiry Badge */}
              <div className="rounded-2xl bg-white border-2 border-dashed border-gold-500/60 p-3.5 sm:p-4 shadow-sm my-2 sm:my-3 max-w-sm mx-auto">
                <div className="flex items-center justify-between border-b border-gold-500/20 pb-2 mb-2 text-xs">
                  <span className="font-medium text-fern-700">Sisterhood Priority Pass</span>
                  <span className="font-mono text-gold-700 font-bold">FERN-VIP-2026</span>
                </div>
                <div className="text-left text-[11px] sm:text-xs text-fern-800 space-y-1">
                  <p><strong>Perk:</strong> Priority Early-Bird Access &amp; Custom Quote</p>
                  <p><strong>Destination:</strong> {selectedDestination}</p>
                  <p><strong>Issued To:</strong> {email || phone}</p>
                </div>
              </div>

              {saveFailed && (
                <p className="text-[11px] sm:text-xs text-amber-800 font-medium max-w-md mx-auto leading-relaxed">
                  We could not save your query online. Please send it to Pallavi on WhatsApp below so it is not lost.
                </p>
              )}

              <p className="text-[11px] sm:text-xs text-fern-700 font-light max-w-md mx-auto leading-relaxed">
                Founder Pallavi Vyas has been notified of your destination wish. Connect directly on WhatsApp now to confirm your cohort placement and receive the complete daily itinerary.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
                <a
                  href={`https://wa.me/${SITE_CONFIG.phone.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg hover:bg-emerald-800 transition-all hover:scale-102"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Voucher to Pallavi on WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto rounded-full border border-fern-800/30 bg-transparent px-5 py-2.5 text-xs font-medium text-fern-900 hover:bg-fern-100 transition-colors cursor-pointer"
                >
                  Back to Site
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
