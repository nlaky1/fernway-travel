"use client";

import { useEffect, useRef, useState } from "react";

// "Continue with Google" for /register: fills name + email from the Google ID token so a
// visitor only has to type her phone number. The token is decoded in the browser for
// prefill only; the registration API still validates every field as before.

type GsiId = {
  initialize: (o: { client_id: string; callback: (r: { credential: string }) => void; auto_select?: boolean }) => void;
  renderButton: (el: HTMLElement, o: Record<string, string | number>) => void;
};

function gsi(): GsiId | undefined {
  return (window as unknown as { google?: { accounts?: { id?: GsiId } } }).google?.accounts?.id;
}

function decodeIdToken(jwt: string): { name?: string; email?: string } {
  const part = jwt.split(".")[1]?.replace(/-/g, "+").replace(/_/g, "/") ?? "";
  const json = new TextDecoder().decode(Uint8Array.from(atob(part), (c) => c.charCodeAt(0)));
  return JSON.parse(json);
}

export default function GoogleQuickFill({
  clientId,
  onFill,
}: {
  clientId: string;
  onFill: (name: string, email: string) => void;
}) {
  const btnRef = useRef<HTMLDivElement>(null);
  const [filledEmail, setFilledEmail] = useState<string | null>(null);
  const onFillRef = useRef(onFill);
  onFillRef.current = onFill;

  useEffect(() => {
    const render = () => {
      const id = gsi();
      if (!id || !btnRef.current) return;
      id.initialize({
        client_id: clientId,
        callback: ({ credential }) => {
          try {
            const p = decodeIdToken(credential);
            if (!p.email) return;
            setFilledEmail(p.email);
            onFillRef.current(p.name ?? "", p.email);
            (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "google_prefill");
          } catch {
            // ignore: the visitor can still type her details
          }
        },
      });
      const width = Math.min(320, btnRef.current.offsetWidth || 320);
      id.renderButton(btnRef.current, { type: "standard", theme: "outline", size: "large", text: "continue_with", shape: "pill", width });
    };

    if (gsi()) {
      render();
      return;
    }
    const SRC = "https://accounts.google.com/gsi/client";
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", render);
    return () => s?.removeEventListener("load", render);
  }, [clientId]);

  return (
    <div className="rounded-2xl bg-ivory-50 border border-gold-500/25 p-4 flex flex-col items-center gap-2 text-center">
      {filledEmail ? (
        <p className="text-sm text-fern-900">
          ✓ Filled from Google: <strong>{filledEmail}</strong>. Now just add your WhatsApp number below.
        </p>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-wider text-fern-800">Fastest way: fill your name &amp; email with Google</p>
          <div ref={btnRef} className="w-full max-w-[320px] flex justify-center min-h-[44px]" />
          <p className="text-[11px] text-fern-600">Or type your details below.</p>
        </>
      )}
    </div>
  );
}
