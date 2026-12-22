"use client";

import React, { useEffect, useState } from "react";

/**
 * Full-screen Fernway emblem loader that plays once per browser session:
 * 1. Centered emblem gently blooms on warm ivory backdrop.
 * 2. Smoothly flies & scales toward the top-left Navbar logo position.
 * 3. Fades out cleanly and unmounts.
 */
export default function LogoSplashLoader() {
  const [phase, setPhase] = useState<"hidden" | "center" | "fly" | "done">("hidden");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("fernway_splash_seen") === "1") {
        setPhase("done");
        return;
      }
      sessionStorage.setItem("fernway_splash_seen", "1");
    } catch {
      // ignore storage restrictions
    }

    setPhase("center");

    const t1 = setTimeout(() => setPhase("fly"), 900);
    const t2 = setTimeout(() => setPhase("done"), 1750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done" || phase === "hidden") return null;

  const isFlying = phase === "fly";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] pointer-events-none transition-opacity duration-700 ease-out ${
        isFlying ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Warm Ivory Full-Screen Backdrop */}
      <div
        className={`absolute inset-0 bg-[#FAF7F2] transition-opacity duration-700 ease-out ${
          isFlying ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Animated Logo Emblem — blooms centered, then flies to top-left navbar slot */}
      <div
        className={`fixed flex items-center gap-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFlying
            ? "top-[38px] left-5 sm:left-8 scale-[0.42] origin-top-left opacity-0"
            : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-100 opacity-100"
        }`}
      >
        <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-white border-2 border-gold-500/60 shadow-2xl shadow-gold-500/20 overflow-hidden p-1.5 flex items-center justify-center">
          <img
            src="/brand/fernway_emblem.webp"
            alt="Fernway"
            className="h-full w-full object-contain"
          />
        </div>
        <div className={`transition-opacity duration-300 ${isFlying ? "opacity-0" : "opacity-100"}`}>
          <span className="block font-serif text-3xl sm:text-4xl font-semibold tracking-wider text-fern-950 leading-none">
            FERNWAY
          </span>
          <span className="block text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-gold-700 mt-1.5">
            Women Who Wander
          </span>
        </div>
      </div>
    </div>
  );
}
