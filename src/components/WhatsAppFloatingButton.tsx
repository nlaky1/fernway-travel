"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppFloatingButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2.5">
      {/* Compact Floating Action Button (No intrusive wide tooltip covering hero buttons) */}
      <a
        href="https://wa.me/917999919170?text=Hi%20Fernway%2C%20I%27d%20love%20to%20know%20about%20your%20upcoming%20trips"
        target="_blank"
        rel="noreferrer"
        className="group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/25 transition-transform duration-200 hover:scale-105 hover:bg-emerald-500 active:scale-95 ring-2 ring-white/80"
        aria-label="Chat with Fernway on WhatsApp"
        title="Chat with Pallavi on WhatsApp"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
      </a>
    </div>
  );
}
