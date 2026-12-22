"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Shield,
  Users,
  Mail,
  Sparkles,
  Search,
  Download,
  RefreshCw,
  LogOut,
  MessageCircle,
  Lock,
  ArrowLeft,
  Calendar,
  MapPin,
} from "lucide-react";
import {
  TripRegistration,
  ContactInquiry,
  RegistrationStatus,
  ContactStatus,
  TOUR_PACKAGES_LIST,
  REGISTRATION_STATUSES,
  CONTACT_STATUSES,
} from "@/lib/fernwayTypes";
import { getWhatsAppLink } from "@/config/site";

interface QuickLead {
  name: string;
  email: string;
  phone: string;
  destination: string;
  timeline?: string;
  date: string;
}

type AdminTab = "registrations" | "contacts" | "leads";

export default function AdminPortalPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("registrations");
  const [registrations, setRegistrations] = useState<TripRegistration[]>([]);
  const [contacts, setContacts] = useState<ContactInquiry[]>([]);
  const [sheetUrl, setSheetUrl] = useState<string | null>(null);
  const [quickLeads, setQuickLeads] = useState<QuickLead[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [dataError, setDataError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [destFilter, setDestFilter] = useState("all");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const authed = sessionStorage.getItem("fernway_admin_auth") === "true";
      if (authed) {
        setPasscode(sessionStorage.getItem("fernway_admin_pass") || "");
        setIsAuthenticated(true);
      }
    }
  }, []);

  const loadAllData = async () => {
    setIsLoadingData(true);
    setDataError("");
    try {
      const [regRes, contactRes] = await Promise.all([
        fetch("/api/registrations", { headers: { "x-admin-passcode": passcode } }),
        fetch("/api/contact", { headers: { "x-admin-passcode": passcode } }),
      ]);
      const regJson = await regRes.json();
      const contactJson = await contactRes.json();
      if (typeof regJson.sheetUrl === "string") setSheetUrl(regJson.sheetUrl);
      if (!regRes.ok || !contactRes.ok) {
        setDataError("Could not read the Google Sheet just now. Tap Refresh, or open the sheet directly.");
      }

      // Everything comes from the Google Sheet (the single source of truth).
      const apiRegs: TripRegistration[] = Array.isArray(regJson.registrations)
        ? regJson.registrations
        : [];
      const apiContacts: ContactInquiry[] = Array.isArray(contactJson.contacts)
        ? contactJson.contacts
        : [];

      setRegistrations(apiRegs);
      setContacts(apiContacts.filter((c) => c.source !== "website-query-modal"));
      setQuickLeads(
        apiContacts
          .filter((c) => c.source === "website-query-modal")
          .map((c) => ({
            name: c.name,
            email: c.email,
            phone: c.phone,
            destination: c.destinationInterest,
            timeline: c.message,
            date: c.createdAt,
          }))
      );
    } catch {
      setDataError("Could not read the Google Sheet just now. Tap Refresh, or open the sheet directly.");
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsCheckingAuth(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (res.ok) {
        sessionStorage.setItem("fernway_admin_auth", "true");
        sessionStorage.setItem("fernway_admin_pass", passcode);
        setIsAuthenticated(true);
      } else {
        setAuthError("Incorrect passcode. Please try again.");
      }
    } catch {
      setAuthError("Unable to verify passcode.");
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("fernway_admin_auth");
    sessionStorage.removeItem("fernway_admin_pass");
    setIsAuthenticated(false);
    setPasscode("");
  };

  const handleUpdateRegStatus = async (id: string, status: RegistrationStatus) => {
    const before = registrations;
    setRegistrations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    const ok = await fetch("/api/registrations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-passcode": passcode },
      body: JSON.stringify({ id, status }),
    })
      .then((r) => r.ok)
      .catch(() => false);
    if (!ok) {
      setRegistrations(before);
      setDataError(`Status for ${id} was NOT saved. Try again or change it in the Google Sheet.`);
    }
  };

  const handleUpdateContactStatus = async (id: string, status: ContactStatus) => {
    const before = contacts;
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    const ok = await fetch("/api/contact", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-passcode": passcode },
      body: JSON.stringify({ id, status }),
    })
      .then((r) => r.ok)
      .catch(() => false);
    if (!ok) {
      setContacts(before);
      setDataError(`Status for ${id} was NOT saved. Try again or change it in the Google Sheet.`);
    }
  };

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((r) => {
      const matchesDest = destFilter === "all" || r.destination.includes(destFilter);
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      return matchesDest && matchesSearch;
    });
  }, [registrations, destFilter, searchQuery]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return contacts.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.message.toLowerCase().includes(q) ||
        c.destinationInterest.toLowerCase().includes(q)
    );
  }, [contacts, searchQuery]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return quickLeads.filter(
      (l) =>
        !q ||
        (l.name || "").toLowerCase().includes(q) ||
        (l.email || "").toLowerCase().includes(q) ||
        (l.phone || "").toLowerCase().includes(q) ||
        (l.destination || "").toLowerCase().includes(q)
    );
  }, [quickLeads, searchQuery]);

  const exportCSV = () => {
    let rows: string[][] = [];
    let filename = "fernway_export.csv";

    if (activeTab === "registrations") {
      filename = "fernway_registrations.csv";
      rows = [
        ["ID", "Full Name", "Phone", "Email", "City", "Package", "Travel Type", "Status", "Created At"],
        ...filteredRegistrations.map((r) => [
          r.id,
          r.fullName,
          r.phone,
          r.email,
          r.city,
          r.destination,
          r.travelType,
          r.status,
          r.createdAt,
        ]),
      ];
    } else if (activeTab === "contacts") {
      filename = "fernway_contacts.csv";
      rows = [
        ["ID", "Name", "Phone", "Email", "Package Interest", "Subject", "Message", "Status", "Created At"],
        ...filteredContacts.map((c) => [
          c.id,
          c.name,
          c.phone,
          c.email,
          c.destinationInterest,
          c.subject,
          c.message.replace(/\n/g, " "),
          c.status,
          c.createdAt,
        ]),
      ];
    } else {
      filename = "fernway_quick_leads.csv";
      rows = [
        ["Name", "Phone", "Email", "Destination", "Timeline", "Date"],
        ...filteredLeads.map((l) => [
          l.name,
          l.phone,
          l.email,
          l.destination,
          l.timeline || "",
          l.date,
        ]),
      ];
    }

    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell || "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl bg-white border border-gold-500/30 p-8 shadow-2xl">
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-fern-900 text-gold-400 shadow-md">
              <Lock className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-700 font-semibold">
              ✦ Fernway Staging Portal ✦
            </span>
            <h1 className="font-serif text-3xl font-medium text-fern-950 mt-1">
              Admin Sign In
            </h1>
            <p className="text-xs text-fern-600 mt-1">
              Manage tour registrations, contact inquiries, and quick leads.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                {authError}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-fern-800 mb-1.5">
                Admin Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter admin passcode"
                className="w-full rounded-xl border border-gold-500/30 bg-ivory-50/50 px-4 py-3 text-sm text-fern-950 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isCheckingAuth}
              className="w-full rounded-full bg-fern-900 py-3 px-5 text-xs font-semibold text-ivory-100 shadow-md hover:bg-fern-800 transition-colors cursor-pointer"
            >
              {isCheckingAuth ? "Verifying..." : "Unlock Admin Dashboard"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-gold-500/15 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-fern-700 hover:text-gold-700 font-medium"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Fernway Website</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ivory-100 text-fern-950 font-sans">
      {/* Top Admin Header */}
      <header className="bg-fern-950 text-ivory-100 border-b border-gold-500/30 sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-white p-0.5 overflow-hidden flex-shrink-0">
              <img src="/brand/fernway_emblem.webp" alt="Fernway" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-wider text-white block leading-none">
                FERNWAY ADMIN
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                Live from Google Sheet
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {sheetUrl && (
              <a
                href={sheetUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-fern-950 hover:bg-gold-400 transition-colors"
              >
                <span>Open registrations sheet</span>
              </a>
            )}
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 px-3.5 py-1.5 text-xs text-ivory-200 hover:bg-fern-900 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Site</span>
            </Link>
            <button
              onClick={loadAllData}
              className="inline-flex items-center gap-1.5 rounded-full bg-fern-900 border border-gold-500/30 px-3.5 py-1.5 text-xs text-gold-300 hover:bg-fern-800 transition-colors cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoadingData ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-fern-950 hover:bg-gold-400 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {dataError && (
          <div className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            {dataError}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-gold-500/25 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-fern-600 mb-2">
              <span className="uppercase tracking-wider font-semibold text-[10px]">Trip Registrations</span>
              <Users className="h-4 w-4 text-gold-600" />
            </div>
            <p className="font-serif text-3xl font-bold text-fern-950">{registrations.length}</p>
            <p className="text-[11px] text-fern-600 mt-1">
              {registrations.filter((r) => r.status === "Pending").length} awaiting payment •{" "}
              <strong className="text-amber-700">
                {registrations.filter((r) => r.status === "Paid – to verify").length} payments to verify
              </strong>
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-gold-500/25 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-fern-600 mb-2">
              <span className="uppercase tracking-wider font-semibold text-[10px]">Contact Inquiries</span>
              <Mail className="h-4 w-4 text-gold-600" />
            </div>
            <p className="font-serif text-3xl font-bold text-fern-950">{contacts.length}</p>
            <p className="text-[11px] text-fern-600 mt-1">
              {contacts.filter((c) => c.status === "New").length} new messages
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-gold-500/25 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-fern-600 mb-2">
              <span className="uppercase tracking-wider font-semibold text-[10px]">Quick Modal Leads</span>
              <Sparkles className="h-4 w-4 text-gold-600" />
            </div>
            <p className="font-serif text-3xl font-bold text-fern-950">{quickLeads.length}</p>
            <p className="text-[11px] text-fern-600 mt-1">Blow Petals &amp; Send Query</p>
          </div>

          <div className="rounded-2xl bg-white border border-gold-500/25 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-fern-600 mb-2">
              <span className="uppercase tracking-wider font-semibold text-[10px]">Active Packages</span>
              <Shield className="h-4 w-4 text-emerald-700" />
            </div>
            <p className="font-serif text-3xl font-bold text-fern-950">{TOUR_PACKAGES_LIST.length}</p>
            <p className="text-[11px] text-fern-600 mt-1">Primary Hub: Bhopal, MP</p>
          </div>
        </div>

        {/* Navigation Tabs & Filters */}
        <div className="rounded-3xl bg-white border border-gold-500/30 p-5 sm:p-6 shadow-md space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gold-500/15 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveTab("registrations")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === "registrations"
                    ? "bg-fern-900 text-ivory-100"
                    : "bg-ivory-100 text-fern-800 hover:bg-ivory-200"
                }`}
              >
                Registrations ({registrations.length})
              </button>
              <button
                onClick={() => setActiveTab("contacts")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === "contacts"
                    ? "bg-fern-900 text-ivory-100"
                    : "bg-ivory-100 text-fern-800 hover:bg-ivory-200"
                }`}
              >
                Contact Messages ({contacts.length})
              </button>
              <button
                onClick={() => setActiveTab("leads")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === "leads"
                    ? "bg-fern-900 text-ivory-100"
                    : "bg-ivory-100 text-fern-800 hover:bg-ivory-200"
                }`}
              >
                Quick Leads ({quickLeads.length})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search className="h-3.5 w-3.5 text-fern-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, city..."
                  className="w-full rounded-full border border-gold-500/30 bg-ivory-50 pl-8 pr-3 py-1.5 text-xs text-fern-950 focus:border-gold-500 focus:outline-none"
                />
              </div>

              {activeTab === "registrations" && (
                <select
                  value={destFilter}
                  onChange={(e) => setDestFilter(e.target.value)}
                  className="rounded-full border border-gold-500/30 bg-ivory-50 px-3 py-1.5 text-xs text-fern-900 focus:outline-none"
                >
                  <option value="all">All Packages</option>
                  <option value="Pachmarhi">Pachmarhi</option>
                  <option value="Gandhi Sagar">Gandhi Sagar</option>
                  <option value="Goa">Goa</option>
                  <option value="Vietnam">Vietnam</option>
                  <option value="Chanderi">Chanderi</option>
                  <option value="Ujjain">Ujjain</option>
                  <option value="Maheshwar">Maheshwar</option>
                </select>
              )}

              <button
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-fern-900 hover:bg-gold-500 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Registrations Table */}
          {activeTab === "registrations" && (
            <div className="space-y-3">
              {filteredRegistrations.length === 0 ? (
                <div className="text-center py-12 text-xs text-fern-600">
                  No tour registrations yet. Test submitting one on{" "}
                  <Link href="/register" className="text-gold-700 font-semibold underline">
                    /register
                  </Link>
                  .
                </div>
              ) : (
                filteredRegistrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-2xl border border-gold-500/20 bg-ivory-50/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded-full">
                          {reg.id}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-fern-950">
                          {reg.fullName}
                        </h3>
                        <span className="text-[11px] text-fern-600">• {reg.travelType}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-fern-700">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-gold-600" />
                          <strong>{reg.destination}</strong>
                        </span>
                        <span>• City: {reg.city}</span>
                        <span>• {reg.phone}</span>
                        <span>• {reg.email || "no email"}</span>
                      </div>

                      {reg.medicalCondition && (
                        <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 inline-block">
                          Medical: {reg.medicalCondition}
                        </p>
                      )}

                      {reg.dietaryOrNotes && (
                        <p className="text-[11px] text-fern-600 italic">
                          Note: {reg.dietaryOrNotes}
                        </p>
                      )}

                      {(reg.upiRef || reg.amountPaid || reg.seatConfirmed === "Yes" || reg.adminNotes) && (
                        <p className="text-sm text-fern-900">
                          {reg.upiRef && <span>UPI ref: <strong className="font-mono">{reg.upiRef}</strong> </span>}
                          {reg.paymentDate && <span>({reg.paymentDate}) </span>}
                          {reg.amountPaid && <span>• Paid: ₹{reg.amountPaid} </span>}
                          {reg.seatConfirmed === "Yes" && <span>• Seat confirmed </span>}
                          {reg.adminNotes && <span>• {reg.adminNotes}</span>}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                      <select
                        value={reg.status}
                        disabled={reg.editable === false}
                        title={reg.editable === false ? "No Reg ID: change this row in the Google Sheet" : "Payment status (saved to the Google Sheet)"}
                        onChange={(e) =>
                          handleUpdateRegStatus(reg.id, e.target.value as RegistrationStatus)
                        }
                        className="rounded-full border border-gold-500/35 bg-white px-3 py-1.5 text-xs font-semibold text-fern-900 focus:outline-none disabled:opacity-60"
                      >
                        {REGISTRATION_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>

                      <a
                        href={getWhatsAppLink(
                          `Hi ${reg.fullName}, thank you for registering for ${reg.destination} (Ref: ${reg.id}) on Fernway! I'm Pallavi — let's finalize your seat.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 2: Contact Messages */}
          {activeTab === "contacts" && (
            <div className="space-y-3">
              {filteredContacts.length === 0 ? (
                <div className="text-center py-12 text-xs text-fern-600">
                  No contact messages yet. Test submitting one on{" "}
                  <Link href="/contact" className="text-gold-700 font-semibold underline">
                    /contact
                  </Link>
                  .
                </div>
              ) : (
                filteredContacts.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-gold-500/20 bg-ivory-50/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded-full">
                          {c.id}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-fern-950">{c.name}</h3>
                        <span className="text-[11px] text-fern-600">• {c.subject}</span>
                      </div>
                      <p className="text-xs text-fern-800 bg-white rounded-xl p-3 border border-gold-500/15">
                        {c.message}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-fern-600">
                        <span>Package: <strong>{c.destinationInterest}</strong></span>
                        <span>• {c.email}</span>
                        {c.phone && <span>• {c.phone}</span>}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                      <select
                        value={c.status}
                        disabled={c.editable === false}
                        title={c.editable === false ? "No ID: change this row in the Google Sheet" : "Status (saved to the Google Sheet)"}
                        onChange={(e) =>
                          handleUpdateContactStatus(c.id, e.target.value as ContactStatus)
                        }
                        className="rounded-full border border-gold-500/35 bg-white px-3 py-1.5 text-xs font-semibold text-fern-900 focus:outline-none disabled:opacity-60"
                      >
                        {CONTACT_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>

                      <a
                        href={`mailto:${c.email}?subject=${encodeURIComponent(`Re: ${c.subject} — Fernway`)}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-fern-900 px-3.5 py-1.5 text-xs font-semibold text-ivory-100 hover:bg-fern-800 transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 3: Quick Modal Leads */}
          {activeTab === "leads" && (
            <div className="space-y-3">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-12 text-xs text-fern-600">
                  No quick leads yet. Try clicking &ldquo;Send Query&rdquo; or &ldquo;Blow Petals &amp; Discover&rdquo; on the homepage.
                </div>
              ) : (
                filteredLeads.map((l, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-gold-500/20 bg-ivory-50/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-semibold text-fern-950">{l.name}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-fern-700">
                        <span><strong>{l.destination}</strong></span>
                        <span>• {l.phone}</span>
                        <span>• {l.email}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-fern-500">
                          <Calendar className="h-3 w-3" />
                          {new Date(l.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <a
                      href={getWhatsAppLink(
                        `Hi ${l.name}, thanks for your Fernway query for ${l.destination}! Here are the trip details.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors self-start sm:self-auto"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
