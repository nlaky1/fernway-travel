"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { SITE_CONFIG, getWhatsAppLink } from "@/config/site";
import { TOUR_PACKAGES_LIST, TripRegistration } from "@/lib/fernwayTypes";
import { TRIPS } from "@/lib/tripsData";
import Image from "next/image";
import GoogleQuickFill from "@/components/GoogleQuickFill";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Shield,
  MessageCircle,
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  Compass,
  QrCode,
  HeartPulse,
} from "lucide-react";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Bhopal");
  const [destination, setDestination] = useState(TOUR_PACKAGES_LIST[0]);
  const [travelType, setTravelType] = useState<TripRegistration["travelType"]>("Solo Traveler");
  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState("");
  const [medicalCondition, setMedicalCondition] = useState("");
  const [dietaryOrNotes, setDietaryOrNotes] = useState("");
  const [agreedSafetyCharter, setAgreedSafetyCharter] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [createdReg, setCreatedReg] = useState<TripRegistration | null>(null);
  const [priceNote, setPriceNote] = useState<string | null>(null);
  const [payToken, setPayToken] = useState<string | null>(null);
  const [upiRef, setUpiRef] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [paymentReported, setPaymentReported] = useState(false);

  const handlePaid = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createdReg) return;
    setPayError("");
    setIsPaying(true);
    try {
      const res = await fetch("/api/registrations/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: createdReg.id, token: payToken, upiRef }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPayError(data.error || "Could not record your payment. Please send the screenshot to Pallavi on WhatsApp.");
        return;
      }
      setPaymentReported(true);
      // GA4: payment reported (UPI ref submitted). No personal data sent.
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "payment_reported", { currency: "INR", value: 13499 });
    } catch {
      setPayError("Network error. Please send the payment screenshot to Pallavi on WhatsApp.");
    } finally {
      setIsPaying(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          city,
          destination,
          travelType,
          emergencyContactName,
          emergencyContactPhone,
          medicalCondition,
          dietaryOrNotes,
          agreedSafetyCharter,
          // Ad attribution: ?utm_source=meta&utm_campaign=... -> "meta/..." in the sheet's Source column.
          utm: (() => {
            const q = new URLSearchParams(window.location.search);
            return [q.get("utm_source"), q.get("utm_campaign")].filter(Boolean).join("/");
          })(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to complete registration. Please try again.");
        setIsSubmitting(false);
        return;
      }

      const reg: TripRegistration = data.registration;
      try {
        const existing = JSON.parse(localStorage.getItem("fernway_registrations") || "[]");
        existing.unshift(reg);
        localStorage.setItem("fernway_registrations", JSON.stringify(existing));
      } catch {
        // ignore localStorage errors
      }

      setPriceNote(typeof data.priceNote === "string" ? data.priceNote : null);
      setPayToken(typeof data.paymentToken === "string" ? data.paymentToken : null);
      setCreatedReg(reg);
      // GA4 key event: a completed registration. No personal data sent.
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { destination });
    } catch {
      setErrorMsg("Network error. Please try again or reach out on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Book for ₹0 now, pay 2 days before the trip (Pallavi, 29 Dec 2026).
  const payBy =
    (createdReg && TRIPS.find((t) => createdReg.destination.startsWith(t.destination.split(",")[0]))?.payBy) ||
    "2 days before the trip";

  const whatsappConfirmMsg = createdReg
    ? paymentReported
      ? `Hi Pallavi, I have paid for ${createdReg.destination} (Reg ID ${createdReg.id}, UPI ref ${upiRef}). Sending the payment screenshot.`
      : `Hi Pallavi, I just booked my seat for ${createdReg.destination} (Reg ID ${createdReg.id}). I will pay by ${payBy}.`
    : "";

  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans selection:bg-gold-500 selection:text-white flex flex-col">
      <Navbar />

      <section className="flex-1 pt-28 sm:pt-32 pb-20 relative overflow-hidden">
        {/* Subtle Warm Editorial Aura */}
        <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-sage-500/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-3xl space-y-8 sm:space-y-10">
          {/* Compact Page Header */}
          <div className="space-y-3 text-center">
            <div className="flex justify-center">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Register", href: "/register" },
                ]}
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-white px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-fern-800 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-500" />
              <span>Women-Only Cohort Registration</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-fern-950 leading-tight">
              Reserve Your Place in the{" "}
              <span className="italic font-light text-gold-600">Sisterhood</span>
            </h1>
            <p className="inline-block rounded-full bg-fern-900 px-4 py-1.5 text-xs sm:text-sm font-semibold text-ivory-100">
              Book your seat for ₹0 now
            </p>
            <p className="text-xs sm:text-sm text-fern-800 leading-relaxed max-w-xl mx-auto">
              Just your name, phone and email. Pay 2 days before the trip to confirm your seat, and Pallavi confirms it personally.
            </p>
            <p className="text-xs sm:text-sm text-fern-800">
              Prefer to talk first?{" "}
              <a
                href={getWhatsAppLink("Hi Pallavi, I saw the Pachmarhi trip (7–9 Jan). Can you tell me more?")}
                className="font-semibold text-gold-700 underline underline-offset-4"
              >
                WhatsApp Pallavi
              </a>
            </p>
          </div>

          {/* Trip summary above the form: what the ad promised (photo, dates, price, inclusions) */}
          {!createdReg && destination.startsWith("Pachmarhi") && (() => {
            const t = TRIPS.find((x) => x.id === "pachmarhi");
            if (!t) return null;
            return (
              <div className="rounded-3xl bg-white border border-gold-500/30 shadow-md overflow-hidden flex flex-col sm:flex-row">
                <div className="relative hidden sm:block sm:h-auto sm:w-56 shrink-0">
                  <Image src={t.heroImage} alt="MPT Amaltas cottage, Pachmarhi" fill sizes="(max-width: 640px) 100vw, 224px" className="object-cover" priority />
                </div>
                <div className="p-5 space-y-2 text-left">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">Women-only · from Bhopal</p>
                  <p className="font-serif text-xl text-fern-950 leading-snug">Pachmarhi · 7–9 Jan 2027</p>
                  {t.priceNote && <p className="text-sm font-semibold text-fern-900">{t.priceNote}</p>}
                  <ul className="text-xs text-fern-800 space-y-0.5">
                    <li className="hidden sm:list-item">✓ AC transfers from Bhopal + local jeeps</li>
                    <li className="hidden sm:list-item">✓ 2 nights at MPT Amaltas heritage cottages</li>
                    <li className="hidden sm:list-item">✓ Breakfast, lunch &amp; dinner · Dhoopgarh sunset, Bee Falls</li>
                    <li>✓ Female trip leader · {t.seatsLeft} of {t.seatsTotal} seats left</li>
                    <li>✓ Women of any age, from any city: the trip starts and ends in Bhopal</li>
                  </ul>
                  <Link href="/trips/pachmarhi" className="inline-block text-xs font-semibold text-gold-600 underline underline-offset-4">See day-by-day itinerary →</Link>
                </div>
              </div>
            );
          })()}

          {/* 1. PRIMARY FOCUS: FULL-WIDTH REGISTRATION FORM AT THE TOP */}
          <div className="rounded-3xl bg-white border border-gold-500/30 p-6 sm:p-9 shadow-xl">
            {!createdReg ? (
              <form onSubmit={handleSubmit} className="space-y-7">
                {errorMsg && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                {SITE_CONFIG.googleClientId && (
                  <GoogleQuickFill
                    clientId={SITE_CONFIG.googleClientId}
                    onFill={(name, mail) => {
                      if (name) setFullName(name);
                      setEmail(mail);
                      setTimeout(() => document.getElementById("reg-phone")?.focus(), 50);
                    }}
                  />
                )}

                {/* Section 1: Your Details */}
                <div className="space-y-4">
                  <div className="border-b border-gold-500/20 pb-2.5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-gold-700">
                      Step 1 of 3
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-fern-950">
                      Your Details
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        WhatsApp / Mobile Number *
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ananya@example.com"
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                      />
                      <p className="mt-1 text-[11px] text-fern-600">
                        We send your registration confirmation here.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        Current City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Bhopal, Indore, Delhi..."
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Trip & Travel Style */}
                <div className="space-y-4">
                  <div className="border-b border-gold-500/20 pb-2.5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-gold-700">
                      Step 2 of 3
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-fern-950">
                      Trip &amp; Travel Style
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        Select Tour Package *
                      </label>
                      <select
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 focus:border-gold-600 focus:bg-white focus:outline-none"
                      >
                        {TOUR_PACKAGES_LIST.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        How Are You Joining? *
                      </label>
                      <select
                        value={travelType}
                        onChange={(e) => setTravelType(e.target.value as TripRegistration["travelType"])}
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 focus:border-gold-600 focus:bg-white focus:outline-none"
                      >
                        <option value="Solo Traveler">Solo Traveler (Joining Cohort)</option>
                        <option value="Mother & Daughter">Mother &amp; Daughter</option>
                        <option value="Friends / Sisters Duo">Friends / Sisters Duo</option>
                        <option value="Custom Group">Custom Private Women&apos;s Group</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Safety & Health */}
                <div className="space-y-4">
                  <div className="border-b border-gold-500/20 pb-2.5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-gold-700">
                      Step 3 of 3
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-fern-950">
                      Safety &amp; Health
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        Emergency Contact Name
                      </label>
                      <input
                        type="text"
                        value={emergencyContactName}
                        onChange={(e) => setEmergencyContactName(e.target.value)}
                        placeholder="Parent / Spouse / Sibling name"
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                        Emergency Contact Number
                      </label>
                      <input
                        type="tel"
                        value={emergencyContactPhone}
                        onChange={(e) => setEmergencyContactPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* NEW: Medical Condition Field */}
                  <div className="rounded-2xl bg-ivory-50 border border-gold-500/30 p-4 space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fern-900">
                      <HeartPulse className="h-4 w-4 text-gold-700" />
                      <span>Medical Condition or Allergies (if any)</span>
                    </label>
                    <input
                      type="text"
                      maxLength={500}
                      value={medicalCondition}
                      onChange={(e) => setMedicalCondition(e.target.value)}
                      placeholder="e.g. Asthma, motion sickness, diabetes, food/drug allergy — or leave blank"
                      className="w-full rounded-xl border border-gold-500/35 bg-white px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:outline-none"
                    />
                    <p className="text-[11px] text-fern-700 leading-relaxed">
                      Kept strictly confidential — shared only with your trip lead so we can care for you safely during the journey.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-fern-900 mb-1.5">
                      Dietary Preferences, Rooming Wishes or Questions
                    </label>
                    <textarea
                      rows={3}
                      value={dietaryOrNotes}
                      onChange={(e) => setDietaryOrNotes(e.target.value)}
                      placeholder="Vegetarian / Jain meals, twin-sharing preference, or any special requests..."
                      className="w-full rounded-xl border border-gold-500/35 bg-ivory-50/60 px-4 py-3 text-sm text-fern-950 placeholder:text-fern-400 focus:border-gold-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-fern-800 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={agreedSafetyCharter}
                    onChange={(e) => setAgreedSafetyCharter(e.target.checked)}
                    className="mt-0.5 rounded border-gold-500 text-fern-900 focus:ring-gold-500"
                  />
                  <span>
                    I agree to Fernway&apos;s women-only cohort guidelines and consent to receive trip itinerary &amp; coordination updates via WhatsApp/Email.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-fern-900 py-3.5 px-6 text-sm font-semibold text-ivory-100 shadow-lg hover:bg-fern-800 transition-colors flex items-center justify-center gap-2 border border-gold-500/40 cursor-pointer disabled:opacity-60"
                >
                  <span className="text-gold-400">✦</span>
                  <span>{isSubmitting ? "Submitting Registration..." : "Complete Registration"}</span>
                  <ArrowRight className="h-4 w-4 text-gold-400" />
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-5">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-700 shadow-sm">
                  <CheckCircle2 className="h-9 w-9 text-emerald-600" />
                </div>

                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-700 font-semibold block">
                    ✦ Registration Received ✦
                  </span>
                  <h2 className="font-serif text-3xl font-medium text-fern-950 mt-1">
                    Welcome to Fernway, {createdReg.fullName}!
                  </h2>
                </div>

                <div className="rounded-2xl bg-ivory-50 border border-dashed border-gold-500/60 p-5 max-w-md mx-auto text-left text-xs text-fern-800 space-y-1.5">
                  <div className="flex items-center justify-between border-b border-gold-500/20 pb-2 mb-2">
                    <span className="font-semibold text-fern-900">Registration Reference</span>
                    <span className="font-mono font-bold text-gold-700">{createdReg.id}</span>
                  </div>
                  <p><strong>Package:</strong> {createdReg.destination}</p>
                  <p><strong>City:</strong> {createdReg.city} • <strong>Type:</strong> {createdReg.travelType}</p>
                  {createdReg.medicalCondition && (
                    <p><strong>Medical note:</strong> Recorded confidentially</p>
                  )}
                  <p><strong>Status:</strong> <span className="text-amber-700 font-semibold">{createdReg.status} Confirmation</span></p>
                </div>

                {/* 3-step flow: 1 Registered -> 2 Pay on QR -> 3 Pallavi verifies and confirms */}
                <ol className="max-w-md mx-auto grid grid-cols-3 gap-2 text-[11px] sm:text-xs font-semibold">
                  <li className="rounded-full bg-emerald-100 text-emerald-800 py-2">1 · Booked ✓</li>
                  <li className={`rounded-full py-2 ${paymentReported ? "bg-emerald-100 text-emerald-800" : "bg-gold-500 text-fern-950"}`}>
                    2 · {paymentReported ? "Paid ✓" : `Pay by ${payBy}`}
                  </li>
                  <li className={`rounded-full py-2 ${paymentReported ? "bg-gold-500 text-fern-950" : "bg-ivory-200 text-fern-600"}`}>3 · Seat confirmed</li>
                </ol>

                {!paymentReported ? (
                  <div className="rounded-2xl bg-white border-2 border-gold-500/60 p-5 max-w-md mx-auto text-left space-y-4 shadow-md">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-bold text-gold-700">Step 2 · Pay by {payBy} to confirm your seat</p>
                      <p className="mt-1 text-lg font-bold text-fern-950">
                        {priceNote ?? "Pallavi will confirm the amount on WhatsApp before you pay."}
                      </p>
                      <p className="mt-1 text-sm text-fern-800">
                        No payment needed today. Pay on UPI any time before {payBy}: Pallavi can share the QR on WhatsApp, or pay now below.
                      </p>
                    </div>

                    <details className="group">
                      <summary className="cursor-pointer list-none rounded-full border border-gold-500/50 px-4 py-3 text-center text-sm font-semibold text-fern-950 group-open:mb-4">
                        Pay now to confirm today
                      </summary>
                    <div className="space-y-4">
                    <div className="flex flex-col items-center gap-2">
                      {SITE_CONFIG.payment.upiQrImage ? (
                        <>
                          <img
                            src={SITE_CONFIG.payment.upiQrImage}
                            alt="Fernway UPI payment QR"
                            className="h-auto w-56 rounded-xl border border-gold-500/40 bg-white p-2"
                          />
                          <p className="text-sm text-fern-900 text-center font-medium">
                            Scan with any UPI app (GPay, PhonePe, Paytm) and pay the amount above.
                          </p>
                          <p className="text-xs text-fern-700 text-center">
                            On this phone? Pay to UPI ID <strong className="select-all">{SITE_CONFIG.payment.upiId}</strong> in your UPI app.
                          </p>
                          {/* Phone visitors can't scan a QR on their own screen: open the UPI app directly. */}
                          <div className="flex w-full gap-2 sm:hidden">
                            <a
                              href={`upi://pay?pa=${SITE_CONFIG.payment.upiId}&pn=Fernway&cu=INR${(() => {
                                const m = priceNote?.match(/₹\s?([\d,]+)/);
                                return m ? `&am=${m[1].replace(/,/g, "")}` : "";
                              })()}&tn=${encodeURIComponent(createdReg.id)}`}
                              className="flex-1 rounded-full bg-gold-500 px-4 py-3 text-center text-sm font-semibold text-fern-950"
                            >
                              Pay in UPI app
                            </a>
                            <button
                              type="button"
                              onClick={() => navigator.clipboard?.writeText(SITE_CONFIG.payment.upiId)}
                              className="rounded-full border border-gold-500/50 px-4 py-3 text-sm font-semibold text-fern-950"
                            >
                              Copy UPI ID
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="h-48 w-48 rounded-xl border-2 border-dashed border-fern-800/40 bg-ivory-50 flex flex-col items-center justify-center text-center p-3">
                            <QrCode className="h-20 w-20 text-fern-800/30" />
                            <span className="mt-2 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">DEMO QR</span>
                          </div>
                          <p className="text-sm text-fern-900 text-center font-medium">
                            Payments by QR are being set up. Please pay only on the UPI QR Pallavi sends you on WhatsApp.
                          </p>
                        </>
                      )}
                    </div>

                    <form onSubmit={handlePaid} className="space-y-3">
                      <label className="block">
                        <span className="text-sm font-semibold text-fern-950">After paying, enter the UPI transaction ID (UTR)</span>
                        <input
                          type="text"
                          inputMode="text"
                          required
                          value={upiRef}
                          onChange={(e) => setUpiRef(e.target.value)}
                          placeholder="e.g. 412345678901"
                          maxLength={30}
                          className="mt-1.5 w-full rounded-xl border border-gold-500/40 bg-ivory-50 px-4 py-3 text-base text-fern-950 focus:border-gold-500 focus:outline-none"
                        />
                      </label>
                      {payError && <p className="text-sm font-semibold text-red-700">{payError}</p>}
                      <button
                        type="submit"
                        disabled={isPaying || !payToken}
                        className="w-full rounded-full bg-fern-900 py-3.5 text-base font-semibold text-ivory-100 hover:bg-fern-800 transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        {isPaying ? "Saving..." : "I have paid"}
                      </button>
                    </form>
                    </div>
                    </details>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500/50 p-5 max-w-md mx-auto text-left space-y-2">
                    <p className="text-xs uppercase tracking-wider font-bold text-emerald-800">Step 3 · Payment sent for verification</p>
                    <p className="text-base text-fern-950">
                      Thank you! Pallavi will check your payment (UPI ref <strong>{upiRef}</strong>) and confirm your seat on WhatsApp.
                      Your seat is confirmed only after she verifies the payment.
                    </p>
                    <p className="text-sm text-fern-800">Please also send her the payment screenshot on WhatsApp.</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={getWhatsAppLink(whatsappConfirmMsg)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-xs font-semibold text-white shadow-md hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message Pallavi on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      setCreatedReg(null);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setMedicalCondition("");
                      setDietaryOrNotes("");
                      setPriceNote(null);
                      setPayToken(null);
                      setUpiRef("");
                      setPaymentReported(false);
                      setPayError("");
                    }}
                    className="w-full sm:w-auto rounded-full border border-fern-800/30 bg-white px-6 py-3 text-xs font-semibold text-fern-900 hover:bg-ivory-100 transition-colors cursor-pointer"
                  >
                    Register Another Traveler
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. SUPPORTING INFO MOVED BELOW THE FORM (2-COLUMN BALANCED STRIP) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-2xl bg-white border border-gold-500/25 p-6 shadow-md space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-700">
                <Compass className="h-4 w-4 text-gold-600" />
                <span>Why Register Early</span>
              </div>
              <ul className="space-y-3 text-xs text-fern-800 font-light">
                <li className="flex items-start gap-2.5">
                  <Users className="h-4 w-4 text-gold-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-fern-950">Intimate Cohorts:</strong> Up to 20 women per departure, so no one ever feels lost in a crowd.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-gold-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-fern-950">Bhopal Departure Hub:</strong> Seamless group departures from Bhopal for MP circuits plus flight assistance for Goa &amp; Vietnam.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Shield className="h-4 w-4 text-gold-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-fern-950">Zero-Compromise Safety:</strong> Vetted MPT &amp; boutique stays, dedicated female trip lead, and 24/7 emergency check-ins.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 text-gold-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-fern-950">Book for ₹0, pay later:</strong> Book your seat now and pay on UPI 2 days before the trip. Pallavi checks the payment and confirms your seat by email.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-fern-900 text-ivory-100 p-6 shadow-md border border-gold-500/30 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
                  Direct Concierge
                </span>
                <h3 className="font-serif text-2xl font-medium text-white">
                  Prefer registering on WhatsApp?
                </h3>
                <p className="text-xs sm:text-sm text-ivory-200 font-light leading-relaxed">
                  Message Pallavi directly at {SITE_CONFIG.phone.display} for quick questions on rooms, solo travel comfort, medical needs, or duo bookings.
                </p>
              </div>
              <a
                href={getWhatsAppLink("Hi Pallavi, I'd like to register for an upcoming Fernway tour!")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-emerald-600 py-3 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat with Pallavi</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}
